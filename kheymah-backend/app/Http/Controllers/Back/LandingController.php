<?php

namespace App\Http\Controllers\Back;

use App\Http\Controllers\Controller;
use App\Models\Landing;
use App\Models\Project;
use App\Models\ProjectCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class LandingController extends Controller
{
    public function index()
    {
        $landings = Landing::with('projectCategory')->paginate(10);
        return view('back.landing.index', compact('landings'));
    }

    public function create()
    {
        $project_categories = ProjectCategory::all();
        return view('back.landing.create', compact('project_categories'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:landings,slug',
            'project_category_id' => 'required|exists:project_categories,id',
            'phone_number' => 'nullable|string|max:20',
            'short_description' => 'nullable|string',
            'content' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'video' => 'nullable|mimetypes:video/mp4,video/mpeg,video/quicktime|max:10240',
            'published' => 'nullable|boolean',
            'show_in_main' => 'nullable|boolean',
            'attributes' => 'nullable|array',
            'attributes.*.name' => 'nullable|string|max:255',
            'attributes.*.value' => 'nullable|string|max:255',
        ]);

        $landing = new Landing();
        $landing->title = $validated['title'];
        $landing->slug = $validated['slug'];
        $landing->project_category_id = $validated['project_category_id'];
        $landing->phone_number = $validated['phone_number'];
        $landing->short_description = $validated['short_description'];
        $landing->content = $validated['content'];
        $landing->published = $request->has('published') ? 1 : 0;
        $landing->show_in_main = $request->has('show_in_main') ? 1 : 0;
        $landing->user_id = Auth::id();
        $landing->view = 0;

        if ($request->hasFile('image')) {
            $landing->image = $request->file('image')->store('uploads/landings/images', 'public');
        }

        if ($request->hasFile('video')) {
            $landing->video = $request->file('video')->store('uploads/landings/videos', 'public');
        }

        $landing->save();

        // Store attributes
        if (!empty($validated['attributes'])) {
            foreach ($validated['attributes'] as $attribute) {
                if (!empty($attribute['name']) && !empty($attribute['value'])) {
                    $landing->attributes()->create([
                        'name' => $attribute['name'],
                        'value' => $attribute['value'],
                    ]);
                }
            }
        }

        return response()->json(['message' => 'لندینگ با موفقیت ایجاد شد'], 200);
    }

    public function edit(Landing $landing)
    {
        $landing->load('attributes');
        $project_categories = ProjectCategory::all();
        return view('back.landing.edit', compact('landing', 'project_categories'));
    }

    public function update(Request $request, Landing $landing)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:landings,slug,' . $landing->id,
            'project_category_id' => 'required|exists:project_categories,id',
            'phone_number' => 'nullable|string|max:20',
            'short_description' => 'nullable|string',
            'content' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'video' => 'nullable|mimetypes:video/mp4,video/mpeg,video/quicktime|max:10240',
            'published' => 'nullable|boolean',
            'show_in_main' => 'nullable|boolean',
            'attributes' => 'nullable|array',
            'attributes.*.id' => 'nullable|exists:landing_attributes,id',
            'attributes.*.name' => 'nullable|string|max:255',
            'attributes.*.value' => 'nullable|string|max:255',
        ]);

        $landing->title = $validated['title'];
        $landing->slug = $validated['slug'];
        $landing->project_category_id = $validated['project_category_id'];
        $landing->phone_number = $validated['phone_number'];
        $landing->short_description = $validated['short_description'];
        $landing->content = $validated['content'];
        $landing->published = $request->has('published') ? 1 : 0;
        $landing->show_in_main = $request->has('show_in_main') ? 1 : 0;
        $landing->user_id = Auth::id();

        if ($request->hasFile('image')) {
            if ($landing->image) {
                Storage::disk('public')->delete($landing->image);
            }
            $landing->image = $request->file('image')->store('uploads/landings/images', 'public');
        }

        if ($request->hasFile('video')) {
            if ($landing->video) {
                Storage::disk('public')->delete($landing->video);
            }
            $landing->video = $request->file('video')->store('uploads/landings/videos', 'public');
        }

        $landing->save();

        // Handle attributes
        if (!empty($validated['attributes'])) {
            $existingIds = [];
            foreach ($validated['attributes'] as $attribute) {
                if (!empty($attribute['name']) && !empty($attribute['value'])) {
                    if (isset($attribute['id'])) {
                        // Update existing attribute
                        $landing->attributes()->where('id', $attribute['id'])->update([
                            'name' => $attribute['name'],
                            'value' => $attribute['value'],
                        ]);
                        $existingIds[] = $attribute['id'];
                    } else {
                        // Create new attribute
                        $newAttribute = $landing->attributes()->create([
                            'name' => $attribute['name'],
                            'value' => $attribute['value'],
                        ]);
                        $existingIds[] = $newAttribute->id;
                    }
                }
            }
            // Delete attributes not included in the request
            $landing->attributes()->whereNotIn('id', $existingIds)->delete();
        } else {
            // Delete all attributes if none provided
            $landing->attributes()->delete();
        }

        return response()->json(['message' => 'لندینگ با موفقیت ویرایش شد'], 200);
    }

    public function destroy(Landing $landing)
    {
        if ($landing->image) {
            Storage::disk('public')->delete($landing->image);
        }
        if ($landing->video) {
            Storage::disk('public')->delete($landing->video);
        }

        // Delete associated attributes
        $landing->attributes()->delete();

        $landing->delete();

        return response()->json(['message' => 'لندینگ با موفقیت حذف شد'], 200);
    }
}
