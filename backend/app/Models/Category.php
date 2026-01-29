<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use HasFactory;

    protected $fillable = ['name'];

    public function questions()
    {
        return $this->hasMany(InterviewQuestion::class);
    }

    public function progresses()
    {
        return $this->hasMany(InterviewProgress::class);
    }
}
