<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class InterventionRequest extends FormRequest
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
            'user_id' => "$condition|exists:users,id",
            'type' => "$condition|string",
            'description' => 'nullable|string',
            'statut' => 'sometimes|in:en_attente,en_cours,terminee',
            'date_intervention' => 'nullable|date',
            'priorite' => "$condition|in:Normal,Urgent",
            'compte_rendu' => 'required_if:statut,terminee|string|nullable'
        ];
    }
}
