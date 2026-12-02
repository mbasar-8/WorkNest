<?php

namespace App\Services;

use App\Models\Project;
use App\Models\User;
use App\Models\Workspace;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use App\Services\TaskListService;

class ProjectService
{
    public function __construct(
        private readonly TaskListService $taskListService,
    ) {
    }

    /**
     * Get all projects belonging to the specified workspace.
     */
    public function index(
        User $user,
        Workspace $workspace,
        int $perPage
    ): LengthAwarePaginator {
        $this->ensureWorkspaceOwnership($user, $workspace);

        return $workspace->projects()
            ->with('workspace')
            ->latest()
            ->paginate($perPage);
    }

    /**
     * Create a project inside the specified workspace.
     *
     * @param array<string, mixed> $data
     */
    public function store(
        User $user,
        Workspace $workspace,
        array $data
    ): Project {
        $this->ensureWorkspaceOwnership($user, $workspace);

        return DB::transaction(function () use ($workspace, $data) {
            $project = $workspace->projects()->create([
                'name' => $data['name'],
                'slug' => Str::slug($data['name'])
                    . '-' . Str::lower(Str::random(6)),
                'description' => $data['description'] ?? null,
                'status' => 'active',
                'color' => $data['color'] ?? null,
                'start_date' => $data['start_date'] ?? null,
                'due_date' => $data['due_date'] ?? null,
            ]);

            $this->taskListService->createDefaultLists($project);

            return $project->load('workspace');
        });
    }

    /**
     * Show a project belonging to the specified workspace.
     */
    public function show(
        User $user,
        Workspace $workspace,
        Project $project
    ): Project {
        $this->ensureProjectAccess($user, $workspace, $project);

        return $project->load('workspace');
    }

    /**
     * Update a project.
     *
     * @param array<string, mixed> $data
     */
    public function update(
        User $user,
        Workspace $workspace,
        Project $project,
        array $data
    ): Project {
        $this->ensureProjectAccess($user, $workspace, $project);

        $project->update([
            'name' => $data['name'],
            'description' => array_key_exists('description', $data)
                ? $data['description']
                : $project->description,
            'status' => $data['status'] ?? $project->status,
            'color' => array_key_exists('color', $data)
                ? $data['color']
                : $project->color,
            'start_date' => array_key_exists('start_date', $data)
                ? $data['start_date']
                : $project->start_date,
            'due_date' => array_key_exists('due_date', $data)
                ? $data['due_date']
                : $project->due_date,
        ]);

        return $project->fresh()->load('workspace');
    }

    /**
     * Delete a project.
     */
    public function destroy(
        User $user,
        Workspace $workspace,
        Project $project
    ): void {
        $this->ensureProjectAccess($user, $workspace, $project);

        $project->delete();
    }

    /**
     * Ensure the authenticated user owns the workspace.
     */
    private function ensureWorkspaceOwnership(
        User $user,
        Workspace $workspace
    ): void {
        if ($workspace->owner_id !== $user->id) {
            throw new ModelNotFoundException();
        }
    }

    /**
     * Ensure the project belongs to the specified workspace
     * and the authenticated user owns that workspace.
     */
    private function ensureProjectAccess(
        User $user,
        Workspace $workspace,
        Project $project
    ): void {
        $this->ensureWorkspaceOwnership($user, $workspace);

        if ($project->workspace_id !== $workspace->id) {
            throw new ModelNotFoundException();
        }
    }
}
