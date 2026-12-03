<?php

use App\Http\Controllers\Api\TaskController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {

    Route::get(
        '/task-lists/{taskList}/tasks',
        [TaskController::class, 'index']
    );

    Route::post(
        '/task-lists/{taskList}/tasks',
        [TaskController::class, 'store']
    );

    Route::get(
        '/tasks/{task}',
        [TaskController::class, 'show']
    );

    Route::put(
        '/tasks/{task}',
        [TaskController::class, 'update']
    );

    Route::delete(
        '/tasks/{task}',
        [TaskController::class, 'destroy']
    );

    Route::patch(
        '/tasks/{task}/move',
        [TaskController::class, 'move']
    );
});
