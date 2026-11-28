<?php

use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'success' => true,
        'message' => 'WorkNest API is running.',
    ]);
});

require __DIR__.'/api/auth.php';
require __DIR__.'/api/profile.php';
require __DIR__.'/api/workspace.php';
require __DIR__.'/api/project.php';
require __DIR__.'/api/task-list.php';
require __DIR__.'/api/task.php';
require __DIR__.'/api/dashboard.php';
