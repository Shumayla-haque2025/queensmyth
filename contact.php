<?php
header('Content-Type: application/json');

// Hostinger: create this mailbox in hPanel > Emails (must match your domain).
$to   = 'haque.shumayla@gmail.com';
$from = 'no-reply@queensmyth.in';

function out($ok, $err = '', $code = 200) {
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'error' => $err]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 'Method not allowed', 405);
if (!empty($_POST['website'])) out(true); // honeypot

$clean = fn($v) => trim(str_replace(["\r", "\n"], ' ', strip_tags((string)$v)));
$name  = $clean($_POST['name'] ?? '');
$phone = $clean($_POST['phone'] ?? '');
$email = trim((string)($_POST['email'] ?? ''));
$msg   = trim(strip_tags((string)($_POST['message'] ?? '')));

if ($name === '' || $msg === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) out(false, 'Invalid input', 422);
if (mb_strlen($name) > 100 || mb_strlen($msg) > 3000) out(false, 'Too long', 422);

// Simple rate limit: one message per 30s per session.
session_start();
if (isset($_SESSION['last']) && time() - $_SESSION['last'] < 30) out(false, 'Please wait', 429);

$subject = '=?UTF-8?B?' . base64_encode("New enquiry from $name - Queens-Myth website") . '?=';
$body = "Name: $name\nPhone: $phone\nEmail: $email\n\nMessage:\n$msg\n";
$headers = "From: Queens-Myth Website <$from>\r\n"
         . "Reply-To: $name <$email>\r\n"
         . "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";

if (!mail($to, $subject, $body, $headers)) out(false, 'Mail failed', 500);
$_SESSION['last'] = time();
out(true);
