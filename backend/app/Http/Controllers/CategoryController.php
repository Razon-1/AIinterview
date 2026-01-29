<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        return response()->json(Category::withCount('questions')->get());
    }

    public function show(Category $category)
    {
        return response()->json($category->load('questions'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate(['name' => 'required|unique:categories']);
        return response()->json(Category::create($validated), 201);
    }

    public function update(Request $request, Category $category)
    {
        $validated = $request->validate(['name' => 'required|unique:categories,name,' . $category->id]);
        $category->update($validated);
        return response()->json($category);
    }

    public function destroy(Category $category)
    {
        $category->delete();
        return response()->json(['message' => 'Deleted'], 204);
    }
}
