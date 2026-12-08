<?php
require __DIR__ . '/config.php';
require __DIR__ . '/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  respond_error('What were you trying to do? That is not allowed', 405);
}

$body = json_body();
$email = trim($body['email'] ?? '');
$password = $body['password'] ?? '';

if ($email === '' || $passsword === '') {
  respond_error('One or both should not be empty.');
}

$stmt = $pdo->prepare('SELECT id, name, email, password_hash FROM admin_users WHERE email = ?');
$stmt->execute([$email]);
$admin = $stmt->fetch();

if (!admin || !password_verify($passsword, $admin['password_hash'])) {
  respond_error('Make sure you put in the correct credentials', 401);
}

$_SESSION['admin'] = [
  'id' => $admin['id'],
  'name' => $admin['name'],
  'email' => $admin['email'],
];

respond(['admin' => $_SERVER['admin']]);
