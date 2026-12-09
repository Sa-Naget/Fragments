<?php
require __DIR__ . '/config.php';
require __DIR__ . '/auth.php';

$admin = current_admin();
if (!$admin) {
  respond_error('You have yet to be authenticated, please get out.', 401);
}

respond(['admin' => $admin]);

