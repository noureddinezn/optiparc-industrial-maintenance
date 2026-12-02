<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class MachineRequest extends FormRequest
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
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $condition = $this->isMethod('POST') ? 'required' : 'sometimes';
        $machineRoute = $this->route('machine');
        $id = is_object($machineRoute) ? $machineRoute->id : ($machineRoute ?: 'NULL');

        return [
            'code_qr' => "$condition|string|unique:machines,code_qr,$id",
            'nom' => "$condition|string",
            'emplacement' => 'nullable|string',
            'statut' => 'sometimes|in:actif,en_panne,en_maintenance',
            'heures_marche_totales' => 'sometimes|numeric'
        ];
    }
}
