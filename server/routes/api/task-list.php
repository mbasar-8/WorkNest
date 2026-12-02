<?php

use App\Http\Controllers\Api\TaskListController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::get(
        '/workspaces/{workspace}/projects/{project}/task-lists',
        [TaskListController::class, 'index']
    );

    Route::post(
        '/workspaces/{workspace}/projects/{project}/task-lists',
        [TaskListController::class, 'store']
    );

    Route::get(
        '/workspaces/{workspace}/projects/{project}/task-lists/{taskList}',
        [TaskListController::class, 'show']
    );

    Route::put(
        '/workspaces/{workspace}/projects/{project}/task-lists/{taskList}',
        [TaskListController::class, 'update']
    );

    Route::delete(
        '/workspaces/{workspace}/projects/{project}/task-lists/{taskList}',
        [TaskListController::class, 'destroy']
    );
});
