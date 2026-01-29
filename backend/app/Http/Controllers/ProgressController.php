<?php

namespace App\Http\Controllers;

use App\Models\InterviewQuestionProgress;
use App\Models\InterviewProgress;
use App\Models\InterviewQuestion;
use Illuminate\Http\Request;

class ProgressController extends Controller
{
    public function markCompleted(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'question_id' => 'required|exists:interview_questions,id',
        ]);

        $progress = InterviewQuestionProgress::firstOrCreate(
            [
                'user_id' => $validated['user_id'],
                'interview_question_id' => $validated['question_id'],
            ],
            [
                'is_completed' => true,
                'completed_at' => now(),
            ]
        );

        if (!$progress->wasRecentlyCreated) {
            $progress->update(['is_completed' => true, 'completed_at' => now()]);
        }

        // Update category progress
        $this->updateCategoryProgress($validated['user_id']);

        return response()->json(['status' => 'completed']);
    }

    public function getProgress($userId, $categoryId)
    {
        $completed = InterviewQuestionProgress::where('user_id', $userId)
            ->where('is_completed', true)
            ->whereHas('question', function ($query) use ($categoryId) {
                $query->where('category_id', $categoryId);
            })
            ->count();

        $total = InterviewQuestion::where('category_id', $categoryId)->count();

        return response()->json([
            'completed' => $completed,
            'total' => $total,
            'percentage' => $total > 0 ? round(($completed / $total) * 100) : 0,
        ]);
    }

    public function getUserProgress($userId)
    {
        $progresses = InterviewProgress::where('user_id', $userId)
            ->with('category')
            ->get()
            ->map(function ($progress) {
                return [
                    'category_id' => $progress->category_id,
                    'category_name' => $progress->category->name,
                    'completed' => $progress->completed_questions,
                    'total' => $progress->total_questions,
                    'percentage' => $progress->total_questions > 0
                        ? round(($progress->completed_questions / $progress->total_questions) * 100)
                        : 0,
                ];
            });

        return response()->json($progresses);
    }

    private function updateCategoryProgress($userId)
    {
        $categories = InterviewQuestion::distinct()->pluck('category_id');

        foreach ($categories as $categoryId) {
            $completed = InterviewQuestionProgress::where('user_id', $userId)
                ->where('is_completed', true)
                ->whereHas('question', function ($query) use ($categoryId) {
                    $query->where('category_id', $categoryId);
                })
                ->count();

            $total = InterviewQuestion::where('category_id', $categoryId)->count();

            InterviewProgress::updateOrCreate(
                ['user_id' => $userId, 'category_id' => $categoryId],
                [
                    'total_questions' => $total,
                    'completed_questions' => $completed,
                    'last_updated' => now(),
                ]
            );
        }
    }
}
