<?php
require __DIR__ . '/config.php';
require __DIR__ . '/auth.php';

function decode_character(array $row): array {
    $row['tags'] = $row['tags'] ? json_decode($row['tags'], true) : [];
    $row['skills'] = $row['skills'] ? json_decode($row['skills'], true) : [];
    $row['tools'] = $row['tools'] ? json_decode($row['tools'], true) : [];
    return $row;
}

function sync_character_aus(PDO $pdo, string $characterId, array $auIds): void {
    $pdo->prepare('DELETE FROM character_aus WHERE character_id = ?')->execute([$characterId]);
    if (empty($auIds)) return;

    $stmt = $pdo->prepare('INSERT INTO character_aus (character_id, au_id) VALUES (?, ?)');
    foreach ($auIds as $auId) {
        $stmt->execute([$characterId, $auId]);
    }
}

$method = $_SERVER['REQUEST_METHOD'];

// --- Public reads: no auth required ---
if ($method === 'GET') {
    if (isset($_GET['slug'])) {
        $stmt = $pdo->prepare('SELECT * FROM characters WHERE slug = ?');
        $stmt->execute([$_GET['slug']]);
        $character = $stmt->fetch();
        if (!$character) respond_error('Subjects not found. Please confirm, Mutiara.', 404);

        $character = decode_character($character);

        $ausStmt = $pdo->prepare(
            'SELECT a.* FROM aus a
             JOIN character_aus ca ON ca.au_id = a.id
             WHERE ca.character_id = ?'
        );
        $ausStmt->execute([$character['id']]);
        $character['aus'] = $ausStmt->fetchAll();

        respond($character);
    }

    $stmt = $pdo->query('SELECT * FROM characters ORDER BY created_at');
    $characters = array_map('decode_character', $stmt->fetchAll());
    respond($characters);
}

// --- Everything past this point is admin-only ---
require_admin();

if ($method === 'POST') {
    $body = json_body();
    $id = uuidv4();

    $stmt = $pdo->prepare(
        'INSERT INTO characters (id, slug, name, short_bio, tags, avatar, generation, fate_number,
            family_name, branding, status, age, birthplace, current_residence, hair_color, highlight,
            eye_color, height, skills, tools)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $id,
        $body['slug'] ?? null,
        $body['name'] ?? null,
        $body['short_bio'] ?? null,
        json_encode($body['tags'] ?? []),
        $body['avatar'] ?? null,
        $body['generation'] ?? null,
        $body['fate_number'] ?? null,
        $body['family_name'] ?? null,
        $body['branding'] ?? null,
        $body['status'] ?? null,
        $body['age'] ?? null,
        $body['birthplace'] ?? null,
        $body['current_residence'] ?? null,
        $body['hair_color'] ?? null,
        $body['highlight'] ?? null,
        $body['eye_color'] ?? null,
        $body['height'] ?? null,
        json_encode($body['skills'] ?? []),
        json_encode($body['tools'] ?? []),
    ]);

    sync_character_aus($pdo, $id, $body['au_ids'] ?? []);

    respond(['id' => $id], 201);
}

if ($method === 'PUT') {
    $id = $_GET['id'] ?? null;
    if (!$id) respond_error('Missing subject`s id');

    $body = json_body();

    $stmt = $pdo->prepare(
        'UPDATE characters SET slug=?, name=?, short_bio=?, tags=?, avatar=?, generation=?, fate_number=?,
            family_name=?, branding=?, status=?, age=?, birthplace=?, current_residence=?, hair_color=?,
            highlight=?, eye_color=?, height=?, skills=?, tools=?
         WHERE id=?'
    );
    $stmt->execute([
        $body['slug'] ?? null,
        $body['name'] ?? null,
        $body['short_bio'] ?? null,
        json_encode($body['tags'] ?? []),
        $body['avatar'] ?? null,
        $body['generation'] ?? null,
        $body['fate_number'] ?? null,
        $body['family_name'] ?? null,
        $body['branding'] ?? null,
        $body['status'] ?? null,
        $body['age'] ?? null,
        $body['birthplace'] ?? null,
        $body['current_residence'] ?? null,
        $body['hair_color'] ?? null,
        $body['highlight'] ?? null,
        $body['eye_color'] ?? null,
        $body['height'] ?? null,
        json_encode($body['skills'] ?? []),
        json_encode($body['tools'] ?? []),
        $id,
    ]);

    sync_character_aus($pdo, $id, $body['au_ids'] ?? []);

    respond(['success' => true]);
}

if ($method === 'DELETE') {
    $id = $_GET['id'] ?? null;
    if (!$id) respond_error('Missing id');

    $stmt = $pdo->prepare('DELETE FROM characters WHERE id = ?');
    $stmt->execute([$id]);

    respond(['Erased.' => true]);
}

respond_error('I assume you know that the approach you use is not allowed, right?', 405);
