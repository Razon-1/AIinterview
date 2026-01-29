<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InterviewAnswer extends Model
{
    use HasFactory;

    protected $table = 'interview_answers';

    protected $fillable = ['answer_text'];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    // Relationships
    public function interviewQuestion()
    {
        return $this->hasOne(InterviewQuestion::class);
    }
}
