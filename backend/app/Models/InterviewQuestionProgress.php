<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InterviewQuestionProgress extends Model
{
    use HasFactory;

    protected $table = 'interview_question_progresses';

    protected $fillable = [
        'user_id',
        'interview_question_id',
        'is_completed',
        'completed_at',
    ];

    protected $casts = [
        'is_completed' => 'boolean',
        'completed_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function interviewQuestion()
    {
        return $this->belongsTo(InterviewQuestion::class);
    }
}
