<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\TaskList\StoreTaskListRequest;
use App\Http\Requests\TaskList\UpdateTaskListRequest;
use App\Http\Resources\TaskListResource;
use App\Models\Project;
use App\Models\TaskList;
use App\Models\Workspace;
use App\Services\TaskListService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TaskListController extends Controller
{
    public function __construct(
        private readonly TaskListService $taskListService,
    ) {
    }

    /**
     * Display a listing of the task lists for the specified project.
     */
    public function index(
        Request $request,
        Workspace $workspace,
        Project $project
    ): JsonResponse {
        $perPage = min(
            max($request->integer('per_page', 10), 1),
            100
        );

        $taskLists = $this->taskListService->index(
            $request->user(),
            $workspace,
            $project,
            $perPage
        );

        return response()->json([
            'success' => true,
            'message' => 'Task lists retrieved successfully.',
            'data' => TaskListResource::collection($taskLists->items()),
            'meta' => [
                'current_page' => $taskLists->currentPage(),
                'last_page' => $taskLists->lastPage(),
                'per_page' => $taskLists->perPage(),
                'total' => $taskLists->total(),
            ],
        ]);
    }

    /**
     * Store a newly created task list.
     */
    public function store(
        StoreTaskListRequest $request,
        Workspace $workspace,
        Project $project
    ): JsonResponse {
        $taskList = $this->taskListService->store(
            $request->user(),
            $workspace,
            $project,
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Task list created successfully.',
            'data' => new TaskListResource($taskList),
        ], 201);
    }

    /**
     * Display the specified task list.
     */
    public function show(
        Request $request,
        Workspace $workspace,
        Project $project,
        TaskList $taskList
    ): JsonResponse {
        $taskList = $this->taskListService->show(
            $request->user(),
            $workspace,
            $project,
            $taskList
        );

        return response()->json([
            'success' => true,
            'message' => 'Task list retrieved successfully.',
            'data' => new TaskListResource($taskList),
        ]);
    }

    /**
     * Update the specified task list.
     */
    public function update(
        UpdateTaskListRequest $request,
        Workspace $workspace,
        Project $project,
        TaskList $taskList
    ): JsonResponse {
        $taskList = $this->taskListService->update(
            $request->user(),
            $workspace,
            $project,
            $taskList,
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Task list updated successfully.',
            'data' => new TaskListResource($taskList),
        ]);
    }

    /**
     * Remove the specified task list.
     */
    public function destroy(
        Request $request,
        Workspace $workspace,
        Project $project,
        TaskList $taskList
    ): JsonResponse {
        $this->taskListService->destroy(
            $request->user(),
            $workspace,
            $project,
            $taskList
        );

        return response()->json([
            'success' => true,
            'message' => 'Task list deleted successfully.',
        ]);
    }
}
