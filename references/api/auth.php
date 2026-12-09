<?php

session_set_cookie_params([
  'lifetime' => 0,
  'path' => '/',
  'samesite' => 'Lax'
]);
session_start();

function current_admin(): ?array {
  return $_SESSION['admin'] ?? null;
}

function require_admin(): array {
  $admin = current_admin();
  if (!$admin) {
    respond_error('You have yet to be authenticated, please get out.', 401);
  }
  return $admin;
}
