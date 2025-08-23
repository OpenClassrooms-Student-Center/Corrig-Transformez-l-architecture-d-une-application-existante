<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreNoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'text' => ['required', 'string', 'max:1000'],
        ];
    }

    public function messages(): array
    {
        return [
            'text.required' => 'Note text is required.',
            'text.string' => 'Note text must be a string.',
            'text.max' => 'Note text cannot exceed 1000 characters.',
        ];
    }
}