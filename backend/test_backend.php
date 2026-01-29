<?php

// Bootstrap Laravel
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(\Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "\n=== BACKEND TESTING ===\n\n";

try {
    // 1. Test Category
    echo "1️⃣  Creating Category...\n";
    $category = \App\Models\Category::create(['name' => 'PHP']);
    echo "✅ Category created: ID={$category->id}, Name={$category->name}\n\n";

    // 2. List all categories
    echo "2️⃣  Fetching all categories...\n";
    $categories = \App\Models\Category::all();
    echo "✅ Total categories: {$categories->count()}\n";
    foreach ($categories as $cat) {
        echo "   - ID:{$cat->id}, Name:{$cat->name}\n";
    }
    echo "\n";

    // 3. Test DifficultyLevel
    echo "3️⃣  Creating Difficulty Level...\n";
    $level = \App\Models\DifficultyLevel::create(['name' => 'Beginner']);
    echo "✅ Difficulty Level created: ID={$level->id}, Name={$level->name}\n\n";

    // 4. Test InterviewAnswer
    echo "4️⃣  Creating Answer...\n";
    $answer = \App\Models\InterviewAnswer::create(['answer_text' => 'This is a sample answer']);
    echo "✅ Answer created: ID={$answer->id}\n\n";

    // 5. Test InterviewQuestion
    echo "5️⃣  Creating Question with relationships...\n";
    $question = \App\Models\InterviewQuestion::create([
        'question_text' => 'What is PHP?',
        'interview_answer_id' => $answer->id,
        'category_id' => $category->id,
        'difficulty_level_id' => $level->id,
    ]);
    echo "✅ Question created: ID={$question->id}\n\n";

    // 6. Test relationships
    echo "6️⃣  Testing relationships...\n";
    $q = \App\Models\InterviewQuestion::find($question->id);
    echo "✅ Question: {$q->question_text}\n";
    echo "✅ Category: {$q->category->name}\n";
    echo "✅ Difficulty: {$q->difficultyLevel->name}\n";
    echo "✅ Answer: {$q->answer->answer_text}\n\n";

    // 7. Test Progress
    echo "7️⃣  Testing Progress tracking...\n";
    $user = \App\Models\User::firstOrCreate(
        ['email' => 'test@example.com'],
        ['name' => 'Test User', 'password' => bcrypt('password')]
    );
    echo "✅ User created/found: {$user->name}\n\n";

    // 8. Mark question complete
    echo "8️⃣  Marking question as completed...\n";
    $progress = \App\Models\InterviewQuestionProgress::create([
        'user_id' => $user->id,
        'interview_question_id' => $question->id,
        'is_completed' => true,
        'completed_at' => now(),
    ]);
    echo "✅ Progress tracked: Question {$progress->interview_question_id} completed\n\n";

    echo "═══════════════════════════════════════\n";
    echo "✅ ALL TESTS PASSED - BACKEND WORKING!\n";
    echo "═══════════════════════════════════════\n\n";

} catch (\Exception $e) {
    echo "❌ ERROR: {$e->getMessage()}\n";
    echo $e->getTraceAsString();
}
