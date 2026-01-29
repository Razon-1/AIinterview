<?php

namespace Database\Seeders;

use App\Models\DifficultyLevel;
use Illuminate\Database\Seeder;

class DifficultyLevelSeeder extends Seeder
{
    public function run(): void
    {
        $levels = [
            ['name' => 'Beginner', 'level_number' => 1],
            ['name' => 'Intermediate', 'level_number' => 2],
            ['name' => 'Advanced', 'level_number' => 3],
        ];

        foreach ($levels as $level) {
            DifficultyLevel::create($level);
        }
    }
}
