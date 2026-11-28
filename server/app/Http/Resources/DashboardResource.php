<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DashboardResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'workspace_count' => $this['workspace_count'],
            'project_count' => $this['project_count'],
            'task_list_count' => $this['task_list_count'],
            'task_count' => $this['task_count'],
            'completed_task_count' => $this['completed_task_count'],
            'pending_task_count' => $this['pending_task_count'],
            'overdue_task_count' => $this['overdue_task_count'],
        ];
    }
}
