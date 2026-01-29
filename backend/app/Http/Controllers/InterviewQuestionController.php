<?php

namespace App\Http\Controllers;

use App\Models\InterviewQuestion;
use App\Models\InterviewAnswer;
use Illuminate\Http\Request;

class InterviewQuestionController extends Controller
{
    public function index(Request $request)
    {
        $query = InterviewQuestion::with('answer');

        if ($request->has('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->has('difficulty_id')) {
            $query->where('difficulty_level_id', $request->difficulty_id);
        }

        return response()->json($query->get());
    }

    public function show($id)
    {
        return response()->json(InterviewQuestion::with('answer')->findOrFail($id));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'question_text' => 'required',
            'answer_text' => 'required',
            'category_id' => 'required|exists:categories,id',
            'difficulty_level_id' => 'required|exists:difficulty_levels,id',
        ]);

        $answer = InterviewAnswer::create(['answer_text' => $validated['answer_text']]);

        $question = InterviewQuestion::create([
            'question_text' => $validated['question_text'],
            'interview_answer_id' => $answer->id,
            'category_id' => $validated['category_id'],
            'difficulty_level_id' => $validated['difficulty_level_id'],
        ]);

        return response()->json($question->load('answer'), 201);
    }

    public function update(Request $request, InterviewQuestion $question)
    {
        $validated = $request->validate([
            'question_text' => 'sometimes|required',
            'answer_text' => 'sometimes|required',
            'category_id' => 'sometimes|required|exists:categories,id',
            'difficulty_level_id' => 'sometimes|required|exists:difficulty_levels,id',
        ]);

        if (isset($validated['answer_text'])) {
            $question->answer->update(['answer_text' => $validated['answer_text']]);
            unset($validated['answer_text']);
        }

        $question->update($validated);
        return response()->json($question->load('answer'));
    }

    public function destroy(InterviewQuestion $question)
    {
        if ($question->answer) {
            $question->answer->delete();
        }
        $question->delete();
        return response()->json(['message' => 'Deleted'], 204);
    }
}
