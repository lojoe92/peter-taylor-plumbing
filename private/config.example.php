<?php
// Copy this to private_html/config.php on the Cloudways server and fill it in there.
// Never put real keys in this repository.
return [
    'brevo_api_key' => '',
    'from_name' => 'Peter Taylor Plumbing Website',
    'from_email' => 'website@petertaylorplumbing.com',
    'send_to' => ['p_plumin@bigpond.net.au'],
    // Optional, for WhatsApp or other alerts through n8n.
    'n8n_url' => '',
    'n8n_secret' => '',
];
