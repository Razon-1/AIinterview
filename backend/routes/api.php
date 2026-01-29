<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\InterviewQuestionController;
use App\Http\Controllers\ProgressController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Category Routes
Route::get('/categories', [CategoryController::class, 'index']);
Route::post('/categories', [CategoryController::class, 'store']);
Route::get('/categories/{category}', [CategoryController::class, 'show']);
Route::put('/categories/{category}', [CategoryController::class, 'update']);
Route::delete('/categories/{category}', [CategoryController::class, 'destroy']);

// Difficulty Levels Route
Route::get('/difficulty-levels', function () {
    return \App\Models\DifficultyLevel::all();
});

// Interview Question Routes
Route::get('/questions', [InterviewQuestionController::class, 'index']);
Route::post('/questions', [InterviewQuestionController::class, 'store']);
Route::get('/questions/{question}', [InterviewQuestionController::class, 'show']);
Route::put('/questions/{question}', [InterviewQuestionController::class, 'update']);
Route::delete('/questions/{question}', [InterviewQuestionController::class, 'destroy']);

// Progress Routes
Route::post('/progress', [ProgressController::class, 'markCompleted']);
Route::get('/progress/{userId}/{categoryId}', [ProgressController::class, 'getProgress']);
Route::get('/progress/user/{userId}', [ProgressController::class, 'getUserProgress']);


