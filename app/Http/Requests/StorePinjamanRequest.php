<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePinjamanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'anggota_id'     => ['required', 'exists:anggota,id'],
            'buku_id'        => ['required', 'exists:buku,id'],
            'tanggal_pinjam' => ['required', 'date', 'before_or_equal:today'],
        ];
    }
}
