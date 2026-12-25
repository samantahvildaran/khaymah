<?php

namespace App\Http\Controllers\Back;

use App\Http\Controllers\Controller;
use App\Models\ProjectCategory;
use Illuminate\Http\Request;


class ProjectCategoryController extends Controller
{

    public function index()
    {
        $categories = ProjectCategory::query()->paginate(10);
        return view('back.project-categories.index', compact('categories'));
    }
    public function create()
    {
        return view('back.project-categories.create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
        ]);

        ProjectCategory::create([
            'name' => $validated['name'],
            'description' => $validated['description'],
        ]);

        return response('success');
    }
    public function edit(ProjectCategory $category)
    {
        return view('back.project-categories.edit', compact('category'));
    }

    public function update(Request $request, ProjectCategory $category)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
        ]);

        $category->update([
            'name' => $validated['name'],
            'description' => $validated['description'],
        ]);

        return redirect()->route('admin.project-categories.index')->with('success');
    }
    public function destroy(ProjectCategory $category)
    {
        if ($category->projects()->exists()) {
            return response()->json([
                'status' => 'error',
                'message' => 'این دسته‌بندی پروژه‌های مرتبط دارد و نمی‌تواند حذف شود.',
                'error_code' => 'error-category-has-project-cant-delete'
            ], 403);
        }

        $category->delete();
        return response()->json([
            'status' => 'success',
            'message' => 'دسته‌بندی با موفقیت حذف شد.'
        ], 200);
    }
}
