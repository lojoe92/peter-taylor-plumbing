<?php
// Receives the enquiry form, keeps a copy, then emails it to Pete through Brevo.
// Settings and passwords live in private_html/config.php on the server, never in this repository.
declare(strict_types=1);

$json = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');

function finish(bool $ok, int $status, string $message): never
{
    global $json;
    http_response_code($status);
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex');
    if ($json) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'message' => $message]);
    } else {
        header('Content-Type: text/html; charset=utf-8');
        $m = htmlspecialchars($message, ENT_QUOTES);
        echo "<!doctype html><html lang=\"en-AU\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Enquiry</title><link rel=\"stylesheet\" href=\"/css/site.css\"><main class=\"band\"><div class=\"wrap stack\"><p>$m</p><a class=\"btn call\" href=\"tel:+61408229135\">Call 0408 229 135</a><p><a href=\"/\">Back to the website</a></p></div></main></html>";
    }
    exit;
}

function post(string $url, array $headers, array $data): bool
{
    $c = curl_init($url);
    curl_setopt_array($c, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($data, JSON_INVALID_UTF8_SUBSTITUTE),
        CURLOPT_HTTPHEADER => array_merge(['Content-Type: application/json', 'Accept: application/json'], $headers),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 10,
    ]);
    $body = curl_exec($c);
    $code = (int) curl_getinfo($c, CURLINFO_RESPONSE_CODE);
    if ($code < 200 || $code > 299) {
        error_log('Enquiry delivery failed: ' . parse_url($url, PHP_URL_HOST) . " answered $code " . substr((string) $body, 0, 200));
        return false;
    }
    return true;
}

const SORRY = 'That did not send. Please call Pete on 0408 229 135.';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /', true, 303);
    exit;
}

$private = getenv('ENQUIRY_PRIVATE_DIR') ?: dirname(__DIR__, 2) . '/private_html';
if (!is_file("$private/config.php")) {
    // Also allow the site to be served straight from public_html.
    $private = dirname(__DIR__) . '/private_html';
}
if (!is_file("$private/config.php")) {
    error_log('Enquiry form: config.php was not found');
    finish(false, 500, SORRY);
}
$config = require "$private/config.php";

$line = fn (string $k, int $max): string => mb_substr(trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string) (is_string($_POST[$k] ?? null) ? $_POST[$k] : '')) ?? ''), 0, $max);
$name = $line('name', 80);
$phone = $line('phone', 30);
$page = $line('page', 100);
$message = mb_substr(trim(str_replace("\r", '', is_string($_POST['message'] ?? null) ? $_POST['message'] : '')), 0, 1500);
$started = (int) ($_POST['started'] ?? 0);

// Robots fill in the hidden box or answer within two seconds. Say thanks and drop it.
if ($line('website', 50) !== '' || ($started > 0 && (microtime(true) * 1000 - $started) < 2000)) {
    finish(true, 200, 'Thanks. Pete has your message.');
}
if ($name === '' || $message === '' || strlen(preg_replace('/\D/', '', $phone) ?? '') < 8) {
    finish(false, 422, 'Please add your name, a phone number and what needs fixing.');
}

// Advertising spam: links, or a phone number that isn't Australian. Say why, so a real customer can fix it.
if (preg_match('~https?://|www\.|\[url|<a\s~i', "$name $message")) {
    finish(false, 422, 'Please take out any web links and send it again, or call Pete on 0408 229 135.');
}
if (!preg_match('/^(?:(?:(?:0011|00)?61)?0?[23478]\d{8}|1[38]00\d{6}|13\d{4}|[2-9]\d{7})$/', preg_replace('/\D/', '', $phone) ?? '')) {
    finish(false, 422, 'Please check the phone number. It needs to be an Australian number, with the area code if it is a landline.');
}

// At most 5 messages an hour from one connection.
$store = "$private/enquiries";
if (!is_dir($store)) {
    @mkdir($store, 0700, true);
}
$limit = "$store/limit-" . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '') . '.json';
$recent = array_values(array_filter((array) json_decode((string) @file_get_contents($limit), true), fn ($t) => is_int($t) && $t > time() - 3600));
if (count($recent) >= 5) {
    finish(false, 429, 'You have sent a few messages already. Please call Pete on 0408 229 135.');
}
$recent[] = time();
@file_put_contents($limit, json_encode($recent), LOCK_EX);

// Tidy up: saved enquiries go after about a year, spam limits after a day.
$oldest = date('Y-m', strtotime('first day of -12 months'));
foreach (glob("$store/*.jsonl") ?: [] as $f) {
    if (basename($f, '.jsonl') < $oldest) {
        @unlink($f);
    }
}
foreach (glob("$store/limit-*.json") ?: [] as $f) {
    if (filemtime($f) < time() - 86400) {
        @unlink($f);
    }
}

// Keep a copy first, so an enquiry is never lost if email is down.
$when = (new DateTimeImmutable('now', new DateTimeZone('Australia/Sydney')))->format('Y-m-d H:i');
$enquiry = ['when' => $when, 'name' => $name, 'phone' => $phone, 'message' => $message, 'page' => $page];
$saved = @file_put_contents("$store/" . substr($when, 0, 7) . '.jsonl', json_encode($enquiry, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE) . "\n", FILE_APPEND | LOCK_EX) !== false;
if (!$saved) {
    error_log('Enquiry form: could not save a copy');
}

$emailed = false;
if (!empty($config['brevo_api_key'])) {
    $emailed = post('https://api.brevo.com/v3/smtp/email', ['api-key: ' . $config['brevo_api_key']], [
        'sender' => ['name' => $config['from_name'], 'email' => $config['from_email']],
        'to' => array_map(fn ($e) => ['email' => $e], $config['send_to']),
        'subject' => "Website enquiry from $name, $phone",
        'textContent' => "Name: $name\nPhone: $phone\n\n$message\n\nSent $when from $page",
    ]);
}

// Optional: also tell n8n, for example to send a WhatsApp message.
$told = false;
if (!empty($config['n8n_url'])) {
    $told = post($config['n8n_url'], ['X-Form-Secret: ' . ($config['n8n_secret'] ?? '')], $enquiry);
}

if (!$emailed && !$told) {
    finish(false, 502, SORRY);
}
finish(true, 200, 'Thanks. Pete has your message.');
