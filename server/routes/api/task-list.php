<?php

use App\Http\Controllers\Api\TaskListController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/task-lists', [TaskListController::class, 'index']);
    Route::post('/task-lists', [TaskListController::class, 'store']);

    Route::get('/task-lists/{taskList}', [TaskListController::class, 'show']);
    Route::put('/task-lists/{taskList}', [TaskListController::class, 'update']);
    Route::delete('/task-lists/{taskList}', [TaskListController::class, 'destroy']);
});
