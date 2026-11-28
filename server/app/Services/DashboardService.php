<?php

namespace App\Services;

use App\Models\Project;
use App\Models\Task;
use App\Models\TaskList;
use App\Models\Workspace;
use App\Models\User;

class DashboardService
{
    /**
     * Get dashboard summary.
     *
     * @return array<string, mixed>
     */
    public function index(User $user): array
    {
        $workspaceCount = Workspace::where('owner_id', $user->id)->count();

        $projectCount = Project::whereHas('workspace', function ($query) use ($user) {
            $query->where('owner_id', $user->id);
        })->count();

        $taskListCount = TaskList::whereHas('project.workspace', function ($query) use ($user) {
            $query->where('owner_id', $user->id);
        })->count();

        $taskCount = Task::whereHas('taskList.project.workspace', function ($query) use ($user) {
            $query->where('owner_id', $user->id);
        })->count();

        $completedTaskCount = Task::whereNotNull('completed_at')
            ->whereHas('taskList.project.workspace', function ($query) use ($user) {
                $query->where('owner_id', $user->id);
            })
            ->count();

        $pendingTaskCount = Task::whereNull('completed_at')
            ->whereHas('taskList.project.workspace', function ($query) use ($user) {
                $query->where('owner_id', $user->id);
            })
            ->count();

        $overdueTaskCount = Task::whereNull('completed_at')
            ->whereDate('due_date', '<', now())
            ->whereHas('taskList.project.workspace', function ($query) use ($user) {
                $query->where('owner_id', $user->id);
            })
            ->count();

        return [
            'workspace_count' => $workspaceCount,
            'project_count' => $projectCount,
            'task_list_count' => $taskListCount,
            'task_count' => $taskCount,
            'completed_task_count' => $completedTaskCount,
            'pending_task_count' => $pendingTaskCount,
            'overdue_task_count' => $overdueTaskCount,
        ];
    }
}
