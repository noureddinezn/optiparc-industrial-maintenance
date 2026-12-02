<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreMachineRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {

            return $this->user() && $this->user()->role === 'admin';

    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'code_qr'=>'required|string|unique:machines',
            'nom'=>'required|string',
            'statut'=>'in:actif, en_panne, en_maintenance',
        ];
    }
}
