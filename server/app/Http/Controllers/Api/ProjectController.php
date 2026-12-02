<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Project\StoreProjectRequest;
use App\Http\Requests\Project\UpdateProjectRequest;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use App\Models\Workspace;
use App\Services\ProjectService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function __construct(
        private readonly ProjectService $projectService
    ) {
    }

    /**
     * Display a listing of the workspace's projects.
     */
    public function index(
        Request $request,
        Workspace $workspace
    ): JsonResponse {
        $perPage = min(
            max($request->integer('per_page', 10), 1),
            100
        );

        $projects = $this->projectService->index(
            $request->user(),
            $workspace,
            $perPage
        );

        return response()->json([
            'success' => true,
            'message' => 'Projects retrieved successfully.',
            'data' => ProjectResource::collection($projects->items()),
            'meta' => [
                'current_page' => $projects->currentPage(),
                'last_page' => $projects->lastPage(),
                'per_page' => $projects->perPage(),
                'total' => $projects->total(),
            ],
        ]);
    }

    /**
     * Store a newly created project.
     */
    public function store(
        StoreProjectRequest $request,
        Workspace $workspace
    ): JsonResponse {
        $project = $this->projectService->store(
            $request->user(),
            $workspace,
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Project created successfully.',
            'data' => new ProjectResource($project),
        ], 201);
    }

    /**
     * Display the specified project.
     */
    public function show(
        Request $request,
        Workspace $workspace,
        Project $project
    ): JsonResponse {
        $project = $this->projectService->show(
            $request->user(),
            $workspace,
            $project
        );

        return response()->json([
            'success' => true,
            'message' => 'Project retrieved successfully.',
            'data' => new ProjectResource($project),
        ]);
    }

    /**
     * Update the specified project.
     */
    public function update(
        UpdateProjectRequest $request,
        Workspace $workspace,
        Project $project
    ): JsonResponse {
        $project = $this->projectService->update(
            $request->user(),
            $workspace,
            $project,
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Project updated successfully.',
            'data' => new ProjectResource($project),
        ]);
    }

    /**
     * Remove the specified project.
     */
    public function destroy(
        Request $request,
        Workspace $workspace,
        Project $project
    ): JsonResponse {
        $this->projectService->destroy(
            $request->user(),
            $workspace,
            $project
        );

        return response()->json([
            'success' => true,
            'message' => 'Project deleted successfully.',
        ]);
    }
}
