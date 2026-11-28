<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Workspace\StoreWorkspaceRequest;
use App\Http\Requests\Workspace\UpdateWorkspaceRequest;
use App\Http\Resources\WorkspaceResource;
use App\Models\Workspace;
use App\Services\WorkspaceService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WorkspaceController extends Controller
{
    public function __construct(
        private readonly WorkspaceService $workspaceService
    ) {
    }

    /**
 * Display a listing of the authenticated user's workspaces.
 */
public function index(Request $request): JsonResponse
{
    $perPage = min(
        max($request->integer('per_page', 10), 1),
        100
    );

    $workspaces = $this->workspaceService->index(
        $request->user(),
        $perPage
    );

    return response()->json([
        'success' => true,
        'message' => 'Workspaces retrieved successfully.',
        'data' => WorkspaceResource::collection($workspaces->items()),
        'meta' => [
            'current_page' => $workspaces->currentPage(),
            'last_page' => $workspaces->lastPage(),
            'per_page' => $workspaces->perPage(),
            'total' => $workspaces->total(),
        ],
    ]);
}

    /**
     * Store a newly created workspace.
     */
    public function store(StoreWorkspaceRequest $request): JsonResponse
    {
        $workspace = $this->workspaceService->store(
            $request->user(),
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Workspace created successfully.',
            'data' => new WorkspaceResource($workspace),
        ], 201);
    }

    /**
     * Display the specified workspace.
     */
    public function show(Workspace $workspace): JsonResponse
    {
        $workspace = $this->workspaceService->show($workspace);

        return response()->json([
            'success' => true,
            'message' => 'Workspace retrieved successfully.',
            'data' => new WorkspaceResource($workspace),
        ]);
    }

    /**
     * Update the specified workspace.
     */
    public function update(
        UpdateWorkspaceRequest $request,
        Workspace $workspace
    ): JsonResponse {
        $workspace = $this->workspaceService->update(
            $workspace,
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Workspace updated successfully.',
            'data' => new WorkspaceResource($workspace),
        ]);
    }

    /**
     * Remove the specified workspace.
     */
    public function destroy(Workspace $workspace): JsonResponse
    {
        $this->workspaceService->destroy($workspace);

        return response()->json([
            'success' => true,
            'message' => 'Workspace deleted successfully.',
        ]);
    }
}
