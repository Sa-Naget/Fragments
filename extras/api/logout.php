<?php
require __DIR__ . '/config.php';
require __DIR__ . '/auth.php';

$_SESSION = [];
session_destroy();

respond(['See you again, soon' => true]);
