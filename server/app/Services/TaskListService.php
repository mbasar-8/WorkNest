<?php

namespace App\Services;

use App\Models\Project;
use App\Models\TaskList;
use App\Models\User;
use App\Models\Workspace;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class TaskListService
{
    /**
     * Ensure the authenticated user owns the workspace,
     * project and task list.
     */
    private function ensureOwnership(
        User $user,
        Workspace $workspace,
        Project $project,
        ?TaskList $taskList = null
    ): void {
        if ($workspace->owner_id !== $user->id) {
            throw new ModelNotFoundException();
        }

        if ($project->workspace_id !== $workspace->id) {
            throw new ModelNotFoundException();
        }

        if ($taskList !== null) {
            if ($taskList->project_id !== $project->id) {
                throw new ModelNotFoundException();
            }
        }
    }

    /**
     * Get all task lists for a project.
     */
    public function index(
        User $user,
        Workspace $workspace,
        Project $project,
        int $perPage
    ): LengthAwarePaginator {
        $this->ensureOwnership(
            $user,
            $workspace,
            $project
        );

        return TaskList::query()
            ->where('project_id', $project->id)
            ->orderBy('position')
            ->paginate($perPage);
    }

    /**
     * Create a new task list.
     *
     * @param array<string,mixed> $data
     */
    public function store(
        User $user,
        Workspace $workspace,
        Project $project,
        array $data
    ): TaskList {
        $this->ensureOwnership(
            $user,
            $workspace,
            $project
        );

        $position = $data['position']
            ?? (
                TaskList::query()
                    ->where('project_id', $project->id)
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
     * Create the default task lists.
     */
    public function createDefaultLists(
        Project $project
    ): void {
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
    public function show(
        User $user,
        Workspace $workspace,
        Project $project,
        TaskList $taskList
    ): TaskList {
        $this->ensureOwnership(
            $user,
            $workspace,
            $project,
            $taskList
        );

        return $taskList->load('project');
    }

    /**
     * Update the specified task list.
     *
     * @param array<string,mixed> $data
     */
    public function update(
        User $user,
        Workspace $workspace,
        Project $project,
        TaskList $taskList,
        array $data
    ): TaskList {
        $this->ensureOwnership(
            $user,
            $workspace,
            $project,
            $taskList
        );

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
            'color' => array_key_exists('color', $data)
                ? $data['color']
                : $taskList->color,
        ]);

        return $taskList->fresh()->load('project');
    }

    /**
     * Delete the specified task list.
     */
    public function destroy(
        User $user,
        Workspace $workspace,
        Project $project,
        TaskList $taskList
    ): void {
        $this->ensureOwnership(
            $user,
            $workspace,
            $project,
            $taskList
        );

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
