<?php
/**
 * Contact form endpoint (OVH shared hosting, PHP mail()).
 * Studio site (dicquemare-solution.fr): receives the contact form and emails it to the founder.
 * Copy of the freelance site's endpoint (../../public/api/contact.php) with studio wording; keep both in sync.
 *
 * Protections: same-origin check, hidden honeypot field, minimum fill time,
 * per-IP rate limit, strict validation and header-injection filtering.
 */

declare(strict_types=1);

// ---- Configuration -------------------------------------------------------
const MAIL_TO      = 'tdicquemare@gmail.com';                   // where requests land
const MAIL_FROM    = 'tdicquemare@dicquemare-solution.fr';      // must be an address of the hosted domain (OVH)
const FROM_NAME    = 'Studio Dicquemare Solution';
const PUBLIC_EMAIL = 'contact@dicquemare-solution.fr';         // address shown to visitors in error messages
const ALLOWED_HOSTS = ['dicquemare-solution.fr', 'www.dicquemare-solution.fr'];
const PROJECT_TYPES = ['Nouvelle app', 'Releases & maintenance', "Reprise d'app"];
const RATE_LIMIT   = 5;      // max messages per IP…
const RATE_WINDOW  = 3600;   // …per hour
const MIN_FILL_MS  = 3000;   // a human needs at least 3 s to fill the form
// --------------------------------------------------------------------------

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Méthode non autorisée.']);
}

// Error messages follow the page language (hidden field "lang" on the English home page).
$EN = (($_POST['lang'] ?? '') === 'en');
function msg(string $fr, string $en): string
{
    global $EN;
    return $EN ? $en : $fr;
}

// Same-origin only (the form is posted with fetch from the site itself).
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$originHost = $origin !== '' ? strtolower((string) parse_url($origin, PHP_URL_HOST)) : '';
if ($originHost === '' || !in_array($originHost, ALLOWED_HOSTS, true)) {
    respond(403, ['ok' => false, 'error' => msg('Origine non autorisée.', 'Origin not allowed.')]);
}

$field = static fn (string $k): string => trim((string) ($_POST[$k] ?? ''));

// Honeypot: real visitors never see or fill this field. Pretend success to bots.
if ($field('website') !== '') {
    respond(200, ['ok' => true]);
}

// Too fast to be human (timestamp set by the page when it loaded).
$ts = (int) $field('ts');
if ($ts > 0 && (int) floor(microtime(true) * 1000) - $ts < MIN_FILL_MS) {
    respond(200, ['ok' => true]);
}

$type    = $field('type');
$name    = $field('name');
$email   = $field('email');
$company = $field('company');
$message = $field('message');

// Strip anything that could inject mail headers.
$oneLine = static fn (string $s): string => preg_replace('/[\r\n\t]+/', ' ', $s) ?? '';
$name    = $oneLine($name);
$email   = $oneLine($email);
$company = $oneLine($company);

if (!in_array($type, PROJECT_TYPES, true)) {
    $type = PROJECT_TYPES[0];
}
if ($name === '' || mb_strlen($name) > 100) {
    respond(422, ['ok' => false, 'error' => msg('Merci d’indiquer votre nom.', 'Please enter your name.')]);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 200) {
    respond(422, ['ok' => false, 'error' => msg('Merci d’indiquer une adresse email valide.', 'Please enter a valid email address.')]);
}
if (mb_strlen($company) > 200) {
    $company = mb_substr($company, 0, 200);
}
if (mb_strlen($message) < 10 || mb_strlen($message) > 5000) {
    respond(422, ['ok' => false, 'error' => msg('Votre message doit faire entre 10 et 5 000 caractères.', 'Your message must be between 10 and 5,000 characters.')]);
}

// Per-IP rate limit (file-based, works on shared hosting).
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$dir = sys_get_temp_dir() . '/dicquemare-contact';
if (!is_dir($dir)) {
    @mkdir($dir, 0700, true);
}
$bucket = $dir . '/' . hash('sha256', $ip) . '.json';
$now = time();
$hits = [];
if (is_file($bucket)) {
    $hits = array_values(array_filter(
        (array) json_decode((string) @file_get_contents($bucket), true),
        static fn ($t) => is_int($t) && $t > $now - RATE_WINDOW
    ));
}
if (count($hits) >= RATE_LIMIT) {
    respond(429, ['ok' => false, 'error' => msg('Trop de messages envoyés. Réessayez plus tard ou écrivez directement à ', 'Too many messages sent. Try again later or write directly to ') . PUBLIC_EMAIL . '.']);
}

// Build and send the email.
$subject = '[Studio] ' . ($EN ? '[EN] ' : '') . 'Projet d’app — ' . $type . ' — ' . $name;
$lines = [
    'Nouvelle demande depuis le site studio dicquemare-solution.fr',
    '',
    'Type de projet : ' . $type,
    'Nom : ' . $name,
    'Email : ' . $email,
];
if ($company !== '') {
    $lines[] = 'Entreprise / app : ' . $company;
}
$lines[] = '';
$lines[] = 'Message :';
$lines[] = $message;
$lines[] = '';
$lines[] = '—';
$lines[] = 'Envoyé le ' . date('d/m/Y à H:i') . ' · IP ' . $ip;
$body = implode("\r\n", $lines);

$headers = [
    'From: ' . mb_encode_mimeheader(FROM_NAME, 'UTF-8') . ' <' . MAIL_FROM . '>',
    'Reply-To: ' . mb_encode_mimeheader($name, 'UTF-8') . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: dicquemare-solution.fr studio contact form',
];

$sent = @mail(
    MAIL_TO,
    mb_encode_mimeheader($subject, 'UTF-8'),
    $body,
    implode("\r\n", $headers),
    '-f' . MAIL_FROM
);

if (!$sent) {
    respond(500, ['ok' => false, 'error' => msg('L’envoi a échoué. Écrivez-nous directement à ', 'Sending failed. Write to us directly at ') . PUBLIC_EMAIL . '.']);
}

$hits[] = $now;
@file_put_contents($bucket, json_encode($hits), LOCK_EX);

respond(200, ['ok' => true]);
