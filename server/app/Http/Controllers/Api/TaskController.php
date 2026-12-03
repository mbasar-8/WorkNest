<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Task\MoveTaskRequest;
use App\Http\Requests\Task\StoreTaskRequest;
use App\Http\Requests\Task\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use App\Models\TaskList;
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
     * Display a listing of tasks for the specified task list.
     */
    public function index(
        Request $request,
        TaskList $taskList
    ): JsonResponse {
        $perPage = min(
            max($request->integer('per_page', 10), 1),
            100
        );

        $tasks = $this->taskService->index(
            $request->user(),
            $taskList,
            $perPage
        );

        return response()->json([
            'success' => true,
            'message' => 'Tasks retrieved successfully.',
            'data' => TaskResource::collection($tasks->items()),
            'meta' => [
                'current_page' => $tasks->currentPage(),
                'last_page' => $tasks->lastPage(),
                'per_page' => $tasks->perPage(),
                'total' => $tasks->total(),
            ],
        ]);
    }

    /**
     * Store a newly created task.
     */
    public function store(
        StoreTaskRequest $request,
        TaskList $taskList
    ): JsonResponse {
        $task = $this->taskService->store(
            $request->user(),
            $taskList,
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
     * Move the specified task.
     */
    public function move(
        MoveTaskRequest $request,
        Task $task
    ): JsonResponse {
        $task = $this->taskService->move(
            $request->user(),
            $task,
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Task moved successfully.',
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
