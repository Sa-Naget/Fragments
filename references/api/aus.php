<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/auth.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    if (isset($_GET['slug'])) {
        $stmt = $pdo->prepare('SELECT * FROM aus WHERE slug = ?');
        $stmt->execute([$_GET['slug']]);
        $au = $stmt->fetch();
        if (!$au) {
            respond_error('Universe has yet to be created.', 404);
        }

        $charStmt = $pdo->prepare(
            'SELECT c.* FROM characters c
            JOIN character_aus ca ON ca.character_id = c.id
            WHERE ca.au_id = ?'
        );
        $charStmt->execute([$au['id']]);
        $au['characters'] = $charStmt->fetchAll();

        respond($au);
    }

    $stmt = $pdo->query('SELECT * FROM aus ORDER BY created_at');
    respond($stmt->fetchAll());
}

require_admin();

if ($method === 'POST') {
    $body = json_body();
    $id = uuidv4();

    $stmt = $pdo->prepare(
        'INSERT INTO aus (id, slug, title, description, cover_image) VALUES (?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $id,
        $body['slug'] ?? null,
        $body['title'] ?? null,
        $body['description'] ?? null,
        $body['cover_image'] ?? null,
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
        'UPDATE aus SET slug=?, title=?, description=?, cover_image=? WHERE id=?'
    );
    $stmt->execute([
        $body['slug'] ?? null,
        $body['title'] ?? null,
        $body['description'] ?? null,
        $body['cover_image'] ?? null,
        $id,
    ]);

    respond(['success' => true]);
}

if ($method === 'DELETE') {
    $id = $_GET['id'] ?? null;
    if (!$id) {
        respond_error('Missing id');
    }

    $stmt = $pdo->prepare('DELETE FROM aus WHERE id = ?');
    $stmt->execute([$id]);

    respond(['success' => true]);
}

respond_error('I assume you know that the approach you use is not allowed, right?', 405);
