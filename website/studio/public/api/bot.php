<?php
/**
 * Crawler log (AI SEO plan): requests from AI assistants and search engines for pages (.html, .xml, .txt, folders)
 * are routed here by /.htaccess (user-agent match). This script serves exactly the same static file as Apache would,
 * then appends one JSON line to ~/botlogs/YYYY-MM.log (outside www/, never public).
 * ~/ci/bin/ai-crawlers (Mac mini) downloads these logs every night and sends them to Matomo (site 2, "Crawlers").
 * Hosting: PHP 8.3 since 2026-12-12 (was 7.4; .ovhconfig in the hosting home). Code stays 7.4-compatible. Humans never go through this file. Images, CSS, JS and PDFs are always served directly.
 */

declare(strict_types=1);

const BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
    'PerplexityBot', 'Perplexity-User', 'Googlebot', 'bingbot', 'Applebot', 'CCBot', 'Meta-ExternalAgent',
    'MistralAI-User', 'DuckAssistBot', 'Amazonbot', 'Bytespider'];
const TYPES = ['html' => 'text/html; charset=utf-8', 'xml' => 'application/xml; charset=utf-8', 'txt' => 'text/plain; charset=utf-8'];

$ua = (string)($_SERVER['HTTP_USER_AGENT'] ?? '');
$bot = 'other';
foreach (BOTS as $b) {
    if (stripos($ua, $b) !== false) { $bot = $b; break; }
}

$root = realpath(__DIR__ . '/..');                       // www/
$path = '/' . ltrim((string)($_GET['p'] ?? ''), '/');    // requested path, without query string
$file = $root . $path;
if (is_dir($file)) $file = rtrim($file, '/') . '/index.html';
$real = realpath($file);
$ext = $real ? strtolower(pathinfo($real, PATHINFO_EXTENSION)) : '';
// Kept PHP 7.4-compatible (no str_starts_with) in case the hosting version is rolled back.
$startsWith = static function (string $s, string $prefix): bool { return strncmp($s, $prefix, strlen($prefix)) === 0; };
$ok = $real !== false && is_file($real) && $startsWith($real, $root . DIRECTORY_SEPARATOR)
    && !$startsWith($real, $root . DIRECTORY_SEPARATOR . 'api' . DIRECTORY_SEPARATOR) && isset(TYPES[$ext]);
$status = $ok ? 200 : 404;

// Log first (never blocks serving if the log can't be written).
$logDir = dirname($root) . '/botlogs';
if (!is_dir($logDir)) @mkdir($logDir, 0700, true);
@file_put_contents($logDir . '/' . gmdate('Y-m') . '.log', json_encode([
    't' => gmdate('c'), 'host' => substr((string)($_SERVER['HTTP_HOST'] ?? ''), 0, 100), 'bot' => $bot, 'path' => substr($path, 0, 300), 'status' => $status, 'ua' => substr($ua, 0, 250),
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);

if (!$ok) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=utf-8');
    echo "Not found\n";
    exit;
}

$mtime = (int)filemtime($real);
header('Content-Type: ' . TYPES[$ext]);
header('Content-Length: ' . (string)filesize($real));
header('Last-Modified: ' . gmdate('D, d M Y H:i:s', $mtime) . ' GMT');
header('X-Robots-Tag: all');
$since = strtotime((string)($_SERVER['HTTP_IF_MODIFIED_SINCE'] ?? '')) ?: 0;
if ($since >= $mtime) { http_response_code(304); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'HEAD') exit;
readfile($real);
