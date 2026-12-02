
<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RegleRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'machine_id' => 'required|exists:machines,id',
            'type'       => 'required|string',
            'max_value'  => 'required|numeric',
        ];
    }
}
