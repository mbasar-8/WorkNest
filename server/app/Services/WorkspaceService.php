<?php

namespace App\Services;

use App\Models\User;
use App\Models\Workspace;
use use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Str;

class WorkspaceService
{
    /**
 * Get all workspaces owned by the authenticated user.
 */
    public function index(User $user, int $perPage): LengthAwarePaginator
    {
        return Workspace::with('owner')
            ->where('owner_id', $user->id)
            ->latest()
            ->paginate($perPage);
    }

    /**
     * Create a new workspace.
     *
     * @param array<string, mixed> $data
     */
    public function store(User $user, array $data): Workspace
    {
        $workspace = Workspace::create([
            'owner_id' => $user->id,
            'name' => $data['name'],
            'slug' => Str::slug($data['name']) . '-' . Str::lower(Str::random(6)),
            'description' => $data['description'] ?? null,
            'logo' => $data['logo'] ?? null,
        ]);

        return $workspace->load('owner');
    }

    /**
     * Show a workspace.
     */
    public function show(Workspace $workspace): Workspace
    {
        return $workspace->load('owner');
    }

    /**
     * Update a workspace.
     *
     * @param array<string, mixed> $data
     */
    public function update(Workspace $workspace, array $data): Workspace
    {
        $workspace->update([
        'name' => $data['name'],
        'description' => $data['description'] ?? null,
        'logo' => $data['logo'] ?? null,
        ]);

        return $workspace->fresh()->load('owner');
    }

    /**
     * Delete a workspace.
     */
    public function destroy(Workspace $workspace): void
    {
        $workspace->delete();
    }


    /**
 * Create the user's personal workspace.
 */
public function createPersonalWorkspace(User $user): Workspace
{
    $workspace = Workspace::create([
        'owner_id' => $user->id,
        'name' => "{$user->name}'s Workspace",
        'slug' => Str::slug($user->name . '-workspace') . '-' . Str::lower(Str::random(6)),
        'description' => 'Personal workspace',
    ]);

    return $workspace->load('owner');
}
}
