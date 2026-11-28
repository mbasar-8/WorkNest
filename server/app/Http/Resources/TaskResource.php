<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TaskResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'task_list' => [
                'id' => $this->taskList->id,
                'name' => $this->taskList->name,
            ],

            'title' => $this->title,
            'description' => $this->description,
            'priority' => $this->priority,
            'position' => $this->position,
            'due_date' => $this->due_date,
            'completed_at' => $this->completed_at,

            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
