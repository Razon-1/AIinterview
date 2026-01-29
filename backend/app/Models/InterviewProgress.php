<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InterviewProgress extends Model
{
    use HasFactory;

    protected $table = 'interview_progresses';

    protected $fillable = [
        'user_id',
        'category_id',
        'total_questions',
        'completed_questions',
        'last_updated',
    ];

    protected $casts = [
        'total_questions' => 'integer',
        'completed_questions' => 'integer',
        'last_updated' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    // Get completion percentage
    public function getCompletionPercentageAttribute()
    {
        if ($this->total_questions === 0) {
            return 0;
        }
        return round(($this->completed_questions / $this->total_questions) * 100, 2);
    }
}
