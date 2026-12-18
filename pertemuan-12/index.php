<?php

declare(strict_types=1);

require_once __DIR__ . '/core/Router.php';
require_once __DIR__ . '/controllers/HomeController.php';
require_once __DIR__ . '/controllers/BukuController.php';

$router = new Router();

// Route GET
$router->get('/', [HomeController::class, 'index']);
$router->get('/buku', [BukuController::class, 'index']);
$router->get('/buku/create', [BukuController::class, 'create']);
$router->get('/buku/edit', [BukuController::class, 'edit']);

// Route POST
$router->post('/buku/store', [BukuController::class, 'store']);
$router->post('/buku/update', [BukuController::class, 'update']);
$router->post('/buku/delete', [BukuController::class, 'delete']);

$router->dispatch($_SERVER['REQUEST_METHOD'], $_SERVER['REQUEST_URI']);