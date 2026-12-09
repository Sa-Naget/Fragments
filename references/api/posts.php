<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/auth.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    if (isset($_GET['au_id'])) {
        $stmt = $pdo->prepare('SELECT * FROM posts WHERE au_id = ? ORDER BY date DESC');
        $stmt->execute([$_GET['au_id']]);
        respond($stmt->fetchAll());
    }

    $stmt = $pdo->query('SELECT * FROM posts ORDER BY date DESC');
    respond($stmt->fetchAll());
}

require_admin();

if ($method === 'POST') {
    $body = json_body();
    $id = uuidv4();

    $stmt = $pdo->prepare(
        'INSERT INTO posts (id, au_id, type, date, title, content, source_link) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $id,
        $body['au_id'] ?? null,
        $body['type'] ?? 'text',
        $body['date'] ?? null,
        $body['title'] ?? null,
        $body['content'] ?? null,
        $body['source_link'] ?? null,
    ]);

    respond(['id' => $id], 201);
}

if ($method === 'PUT') {
    $id = $_GET['id'] ?? null;
    if (!$id) {
        respond_error('Missing subject`s id');
    }
    $body = json_body();

    $stmt = $pdo->prepare(
        'UPDATE posts SET au_id=?, type=?, date=?, title=?, content=?, source_link=? WHERE id=?'
    );
    $stmt->execute([
        $body['au_id'] ?? null,
        $body['type'] ?? 'text',
        $body['date'] ?? null,
        $body['title'] ?? null,
        $body['content'] ?? null,
        $body['source_link'] ?? null,
        $id,
    ]);

    respond(['success' => true]);
}

if ($method === 'DELETE') {
    $id = $_GET['id'] ?? null;
    if (!$id) {
        respond_error('Missing subject`s id');
    }

    $stmt = $pdo->prepare('DELETE FROM posts WHERE id = ?');
    $stmt->execute([$id]);

    respond(['success' => true]);
}

respond_error('I assume you know that the approach you use is not allowed, right?', 405);
