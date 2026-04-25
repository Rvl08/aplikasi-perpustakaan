<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreBukuRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'judul_buku' => ['required', 'string', 'max:200'],
            'penerbit'   => ['required', 'string', 'max:100'],
            'dimensi'    => ['required', 'string', 'max:50'],
            'stock'      => ['required', 'integer', 'min:0'],
        ];
    }
}
