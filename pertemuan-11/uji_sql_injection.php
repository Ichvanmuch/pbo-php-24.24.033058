<?php

declare(strict_types=1);

require_once __DIR__ . '/src/Database.php';

use App\Database;

$pdo = Database::getConnection();

// Simulasi input berbahaya dari pengguna
$inputJahat = "' OR '1'='1";

echo "=== 1. VERSI RENTAN (Tanpa Prepared Statement) ===\n";
$sqlRentan = "SELECT * FROM buku WHERE judul = '$inputJahat'";
$hasilRentan = $pdo->query($sqlRentan)->fetchAll();
echo "Query: $sqlRentan\n";
echo "Jumlah data bocor: " . count($hasilRentan) . " baris!\n\n";

echo "=== 2. VERSI AMAN (PDO Prepared Statement) ===\n";
$stmtAman = $pdo->prepare('SELECT * FROM buku WHERE judul = :judul');
$stmtAman->execute(['judul' => $inputJahat]);
$hasilAman = $stmtAman->fetchAll();
echo "Jumlah data dikembalikan: " . count($hasilAman) . " baris (AMAN).\n";