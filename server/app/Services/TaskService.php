<?php

namespace App\Services;

use App\Models\Task;
use App\Models\TaskList;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\DB;

class TaskService
{
    /**
 * Get all tasks owned by the authenticated user.
 */
public function index(User $user, int $perPage): LengthAwarePaginator
{
    return Task::with('taskList')
        ->whereHas('taskList.project.workspace', function ($query) use ($user) {
            $query->where('owner_id', $user->id);
        })
        ->orderBy('position')
        ->paginate($perPage);
}

    /**
     * Create a new task.
     *
     * @param array<string, mixed> $data
     */
    public function store(User $user, array $data): Task
    {
        $taskList = TaskList::whereHas('project.workspace', function ($query) use ($user) {
            $query->where('owner_id', $user->id);
        })->findOrFail($data['task_list_id']);

        $position = $taskList->tasks()->count() + 1;

        $task = Task::create([
            'task_list_id' => $taskList->id,
            'title' => $data['title'],
            'description' => $data['description'] ?? null,
            'priority' => $data['priority'] ?? 'medium',
            'position' => $position,
            'due_date' => $data['due_date'] ?? null,
        ]);

        return $task->load('taskList');
    }

    /**
     * Show a task.
     */
    public function show(User $user, Task $task): Task
    {
        $this->ensureOwnership($user, $task);

        return $task->load('taskList');
    }

    /**
     * Update a task.
     *
     * @param array<string, mixed> $data
     */
    public function update(User $user, Task $task, array $data): Task
    {
        $this->ensureOwnership($user, $task);

        $task->update([
            'title' => $data['title'] ?? $task->title,
            'description' => $data['description'] ?? $task->description,
            'priority' => $data['priority'] ?? $task->priority,
            'due_date' => $data['due_date'] ?? $task->due_date,
            'completed_at' => $data['completed_at'] ?? $task->completed_at,
        ]);

        return $task->fresh()->load('taskList');
    }

    /**
     * Move a task.
     *
     * @param array<string, mixed> $data
     */
    public function move(User $user, Task $task, array $data): Task
    {
        $this->ensureOwnership($user, $task);

        return DB::transaction(function () use ($task, $data, $user) {

            $targetList = TaskList::whereHas('project.workspace', function ($query) use ($user) {
                $query->where('owner_id', $user->id);
            })->findOrFail($data['task_list_id']);

            $newPosition = $this->clampPosition(
                $targetList,
                (int) $data['position'],
                $task
            );

            if ($task->task_list_id === $targetList->id) {
                $this->moveWithinList(
                    $task,
                    $newPosition
                );
            } else {
                $this->moveAcrossLists(
                    $task,
                    $targetList,
                    $newPosition
                );
            }

            return $task->fresh()->load('taskList');
        });
    }


        /**
     * Delete a task.
     */
    public function destroy(User $user, Task $task): void
    {
        $this->ensureOwnership($user, $task);

        DB::transaction(function () use ($task) {

            $taskListId = $task->task_list_id;
            $deletedPosition = $task->position;

            $task->delete();

            Task::where('task_list_id', $taskListId)
                ->where('position', '>', $deletedPosition)
                ->decrement('position');
        });
    }

    /**
     * Move a task within the same task list.
     */
    private function moveWithinList(Task $task, int $newPosition): void
    {
        $oldPosition = $task->position;

        if ($oldPosition === $newPosition) {
            return;
        }

        if ($newPosition < $oldPosition) {

            Task::where('task_list_id', $task->task_list_id)
                ->whereBetween('position', [$newPosition, $oldPosition - 1])
                ->increment('position');

        } else {

            Task::where('task_list_id', $task->task_list_id)
                ->whereBetween('position', [$oldPosition + 1, $newPosition])
                ->decrement('position');
        }

        $task->update([
            'position' => $newPosition,
        ]);
    }

    /**
     * Move a task to another task list.
     */
    private function moveAcrossLists(
        Task $task,
        TaskList $targetList,
        int $newPosition
    ): void {

        Task::where('task_list_id', $task->task_list_id)
            ->where('position', '>', $task->position)
            ->decrement('position');

        Task::where('task_list_id', $targetList->id)
            ->where('position', '>=', $newPosition)
            ->increment('position');

        $task->update([
            'task_list_id' => $targetList->id,
            'position' => $newPosition,
        ]);
    }

    /**
     * Clamp the requested position.
     */
    private function clampPosition(
        TaskList $taskList,
        int $position,
        ?Task $movingTask = null
    ): int {

        $count = $taskList->tasks()->count();

        if (
            $movingTask &&
            $movingTask->task_list_id === $taskList->id
        ) {
            $count--;
        }

        $max = max(1, $count + 1);

        return max(
            1,
            min($position, $max)
        );
    }

    /**
     * Ensure the authenticated user owns the task.
     */
    private function ensureOwnership(User $user, Task $task): void
    {
        $task->loadMissing('taskList.project.workspace');

        if (
            $task->taskList
                ->project
                ->workspace
                ->owner_id !== $user->id
        ) {
            throw new ModelNotFoundException();
        }
    }
}
