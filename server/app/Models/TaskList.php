<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TaskList extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'project_id',
        'name',
        'position',
        'color',
    ];

    /**
     * Get the project that owns the task list.
     */
    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }
}
