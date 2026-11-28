<?php

namespace App\Services;

use App\Models\Project;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use App\Services\TaskListService;

class ProjectService
{
    public function __construct(
    private readonly TaskListService $taskListService,
) {
}
    /**
 * Get all projects owned by the authenticated user.
 */
public function index(User $user, int $perPage): LengthAwarePaginator
{
    return Project::with('workspace')
        ->whereHas('workspace', function ($query) use ($user) {
            $query->where('owner_id', $user->id);
        })
        ->latest()
        ->paginate($perPage);
}

    /**
 * Create a new project.
 *
 * @param array<string, mixed> $data
 */
public function store(User $user, array $data): Project
{
    return DB::transaction(function () use ($user, $data) {

        $workspace = $user->ownedWorkspaces()
            ->findOrFail($data['workspace_id']);

        $project = Project::create([
            'workspace_id' => $workspace->id,
            'name' => $data['name'],
            'slug' => Str::slug($data['name']) . '-' . Str::lower(Str::random(6)),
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
     * Show a project.
     */
    public function show(User $user, Project $project): Project
    {
        $this->ensureOwnership($user, $project);

        return $project->load('workspace');
    }

    /**
     * Update a project.
     *
     * @param array<string, mixed> $data
     */
    public function update(User $user, Project $project, array $data): Project
    {
        $this->ensureOwnership($user, $project);

        $project->update([
    'name' => $data['name'],
    'description' => $data['description'] ?? $project->description,
    'status' => $data['status'] ?? $project->status,
    'color' => $data['color'] ?? $project->color,
    'start_date' => $data['start_date'] ?? $project->start_date,
    'due_date' => $data['due_date'] ?? $project->due_date,
]);

        return $project->fresh()->load('workspace');
    }

    /**
     * Delete a project.
     */
    public function destroy(User $user, Project $project): void
    {
        $this->ensureOwnership($user, $project);

        $project->delete();
    }

    /**
     * Ensure the authenticated user owns the project's workspace.
     */
    private function ensureOwnership(User $user, Project $project): void
    {
        $project->loadMissing('workspace');

        if ($project->workspace->owner_id !== $user->id) {
            throw new ModelNotFoundException();
        }
    }
}
