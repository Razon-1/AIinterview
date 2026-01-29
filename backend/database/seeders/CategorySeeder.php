<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Natural Language Processing', 'slug' => 'nlp', 'description' => '75 Interview Questions'],
            ['name' => 'Machine Learning', 'slug' => 'ml', 'description' => '75 Interview Questions'],
            ['name' => 'Deep Learning', 'slug' => 'dl', 'description' => '75 Interview Questions'],
            ['name' => 'Computer Vision', 'slug' => 'cv', 'description' => '75 Interview Questions'],
            ['name' => 'Generative AI', 'slug' => 'genai', 'description' => '75 Interview Questions'],
            ['name' => 'LLM', 'slug' => 'llm', 'description' => '75 Interview Questions'],
            ['name' => 'RAG', 'slug' => 'rag', 'description' => '75 Interview Questions'],
            ['name' => 'FASS', 'slug' => 'fass', 'description' => '75 Interview Questions'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
