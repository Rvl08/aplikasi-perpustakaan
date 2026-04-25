<?php

namespace App\Enums;

enum StatusPinjaman: string
{
    case Dipinjam     = 'dipinjam';
    case Dikembalikan = 'dikembalikan';
}
