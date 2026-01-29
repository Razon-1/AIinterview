<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InterviewQuestion extends Model
{
    use HasFactory;

    protected $table = 'interview_questions';

    protected $fillable = [
        'question_text',
        'interview_answer_id',
        'category_id',
        'difficulty_level_id',
    ];

    public function answer()
    {
        return $this->belongsTo(InterviewAnswer::class, 'interview_answer_id');
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function difficultyLevel()
    {
        return $this->belongsTo(DifficultyLevel::class, 'difficulty_level_id');
    }

    public function progresses()
    {
        return $this->hasMany(InterviewQuestionProgress::class);
    }
}
