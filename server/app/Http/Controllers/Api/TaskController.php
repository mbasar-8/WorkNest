<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Task\StoreTaskRequest;
use App\Http\Requests\Task\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use App\Services\TaskService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function __construct(
        private readonly TaskService $taskService,
    ) {
    }

    /**
     * Display a listing of the authenticated user's tasks.
     */
    public function index(Request $request): JsonResponse
    {
        $tasks = $this->taskService->index(
            $request->user()
        );

        return response()->json([
            'success' => true,
            'message' => 'Tasks retrieved successfully.',
            'data' => TaskResource::collection($tasks),
        ]);
    }

    /**
     * Store a newly created task.
     */
    public function store(
        StoreTaskRequest $request
    ): JsonResponse {
        $task = $this->taskService->store(
            $request->user(),
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Task created successfully.',
            'data' => new TaskResource($task),
        ], 201);
    }

    /**
     * Display the specified task.
     */
    public function show(
        Request $request,
        Task $task
    ): JsonResponse {
        $task = $this->taskService->show(
            $request->user(),
            $task
        );

        return response()->json([
            'success' => true,
            'message' => 'Task retrieved successfully.',
            'data' => new TaskResource($task),
        ]);
    }

    /**
     * Update the specified task.
     */
    public function update(
        UpdateTaskRequest $request,
        Task $task
    ): JsonResponse {
        $task = $this->taskService->update(
            $request->user(),
            $task,
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Task updated successfully.',
            'data' => new TaskResource($task),
        ]);
    }

    /**
     * Remove the specified task.
     */
    public function destroy(
        Request $request,
        Task $task
    ): JsonResponse {
        $this->taskService->destroy(
            $request->user(),
            $task
        );

        return response()->json([
            'success' => true,
            'message' => 'Task deleted successfully.',
        ]);
    }
}
