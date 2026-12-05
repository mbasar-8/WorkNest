<?php

namespace App\Http\Requests\Task;

use Illuminate\Foundation\Http\FormRequest;

class MoveTaskRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'task_list_id' => [
                'required',
                'integer',
                'exists:task_lists,id',
            ],

            'position' => [
                'nullable',
                'integer',
                'min:1',
            ],
        ];
    }
}
