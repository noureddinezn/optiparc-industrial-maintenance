<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AlerteRequest extends FormRequest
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
            'mesure_id' => 'nullable|exists:mesures,id',
            'niveau' => "$condition|in:critique,avertissement,Urgent,Moyen,Faible",
            'message' => "$condition|string",
            'statut' => 'sometimes|in:non_resolu,resolu,non_resolue,resolue'
        ];
    }
}
