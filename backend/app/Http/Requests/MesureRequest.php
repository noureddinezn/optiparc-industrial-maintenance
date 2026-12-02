<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class MesureRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $condition = $this->isMethod('POST') ? 'required' : 'sometimes';

        return [
            'machine_id' => "$condition|exists:machines,id",
            'temperature' => "$condition|numeric",
            'pression' => "$condition|numeric",
            'vibration' => "nullable|numeric"
        ];
    }
}
