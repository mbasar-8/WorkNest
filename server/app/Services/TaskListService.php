<?php

namespace App\Services;

use App\Models\Project;
use App\Models\TaskList;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class TaskListService
{
    /**
 * Get all task lists for the authenticated user's projects.
 */
public function index(User $user, int $perPage): LengthAwarePaginator
{
    return TaskList::with('project')
        ->whereHas('project.workspace', function ($query) use ($user) {
            $query->where('owner_id', $user->id);
        })
        ->orderBy('position')
        ->paginate($perPage);
}

    /**
     * Create a new task list.
     *
     * @param array<string, mixed> $data
     */
    public function store(User $user, array $data): TaskList
    {
        $project = Project::query()
            ->whereHas('workspace', function ($query) use ($user) {
                $query->where('owner_id', $user->id);
            })
            ->findOrFail($data['project_id']);

        $position = $data['position']
            ?? (
                TaskList::where('project_id', $project->id)
                    ->max('position') + 1
            );

        $taskList = TaskList::create([
            'project_id' => $project->id,
            'name' => $data['name'],
            'position' => $position,
            'color' => $data['color'] ?? null,
        ]);

        return $taskList->load('project');
    }

    /**
     * Create the default task lists for a project.
     */
    public function createDefaultLists(Project $project): void
    {
        $defaultLists = [
            [
                'name' => 'Todo',
                'position' => 1,
            ],
            [
                'name' => 'In Progress',
                'position' => 2,
            ],
            [
                'name' => 'Review',
                'position' => 3,
            ],
            [
                'name' => 'Done',
                'position' => 4,
            ],
        ];

        foreach ($defaultLists as $list) {
            TaskList::create([
                'project_id' => $project->id,
                'name' => $list['name'],
                'position' => $list['position'],
                'color' => null,
            ]);
        }
    }

    /**
     * Display the specified task list.
     */
    public function show(User $user, TaskList $taskList): TaskList
    {
        $this->ensureOwnership($user, $taskList);

        return $taskList->load('project');
    }

    /**
     * Ensure the authenticated user owns the task list.
     */
    private function ensureOwnership(User $user, TaskList $taskList): void
    {
        $taskList->loadMissing('project.workspace');

        if ($taskList->project->workspace->owner_id !== $user->id) {
            throw new ModelNotFoundException();
        }
    }

    /**
     * Update the specified task list.
     *
     * @param array<string, mixed> $data
     */
    public function update(
        User $user,
        TaskList $taskList,
        array $data
    ): TaskList {
        $this->ensureOwnership($user, $taskList);

        if (
            isset($data['position']) &&
            $data['position'] !== $taskList->position
        ) {
            $this->reorder(
                $taskList,
                $data['position']
            );
        }

        $taskList->update([
            'name' => $data['name'],
            'color' => $data['color'] ?? $taskList->color,
        ]);

        return $taskList->fresh()->load('project');
    }

    /**
     * Delete the specified task list.
     */
    public function destroy(
        User $user,
        TaskList $taskList
    ): void {
        $this->ensureOwnership($user, $taskList);

        $deletedPosition = $taskList->position;
        $projectId = $taskList->project_id;

        $taskList->delete();

        TaskList::query()
            ->where('project_id', $projectId)
            ->where('position', '>', $deletedPosition)
            ->decrement('position');
    }

    /**
     * Reorder task lists within a project.
     */
    public function reorder(
        TaskList $taskList,
        int $newPosition
    ): void {
        $maxPosition = TaskList::query()
            ->where('project_id', $taskList->project_id)
            ->count();

        $newPosition = max(
            1,
            min($newPosition, $maxPosition)
        );

        if ($newPosition === $taskList->position) {
            return;
        }

        if ($newPosition < $taskList->position) {

            TaskList::query()
                ->where('project_id', $taskList->project_id)
                ->whereBetween('position', [
                    $newPosition,
                    $taskList->position - 1,
                ])
                ->increment('position');

        } else {

            TaskList::query()
                ->where('project_id', $taskList->project_id)
                ->whereBetween('position', [
                    $taskList->position + 1,
                    $newPosition,
                ])
                ->decrement('position');
        }

        $taskList->update([
            'position' => $newPosition,
        ]);
    }
}
