<?php

namespace App\Http\Controllers\Back;

use App\Http\Controllers\Controller;
use App\Jobs\SendCampaignDiscount;
use App\Models\Campaign;
use App\Models\Discount;
use Illuminate\Http\Request;

class CampaignController extends Controller
{
    public function index()
    {
        $campaigns = Campaign::paginate(10);
        return view('back.campaigns.index', compact('campaigns'));
    }

    public function create()
    {
        return view('back.campaigns.create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'calculation_type' => 'required|in:fixed,percentage',
            'value' => 'required|numeric|min:0',
            'points' => 'required|numeric|min:0',
            'discount_option' => 'required|in:manual,auto',
            'discount_code' => 'required_if:discount_option,manual|string|unique:discounts,code',
        ]);

        $discount_code = $request->discount_option === 'manual' ? $request->discount_code : 'CAMP_' . strtoupper(uniqid());
        $discount = Discount::create([
            'title' => 'تخفیف کمپین ' . $request->name,
            'code' => $discount_code,
            'start_date' => now(),
            'end_date' => now()->addWeek(),
            'type' => 'percent',
            'amount' => 10,
            'lang' => app()->getLocale(),
            'published' => true,
        ]);

        $campaign = Campaign::create([
            'name' => $request->name,
            'calculation_type' => $request->calculation_type,
            'value' => $request->value,
            'points' => $request->points,
            'discount_id' => $discount->id,
        ]);

        return redirect()->route('admin.campaigns.index')->with('success', 'کمپین با موفقیت ایجاد شد');
    }

    public function edit($id)
    {
        $campaign = Campaign::findOrFail($id);
        return view('back.campaigns.edit', compact('campaign'));
    }

    public function update(Request $request, $id)
    {
        $campaign = Campaign::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'calculation_type' => 'required|in:fixed,percentage',
            'value' => 'required|numeric|min:0',
            'points' => 'required|numeric|min:0',
            'discount_option' => 'required|in:manual,auto',
            'discount_code' => 'required_if:discount_option,manual|string|unique:discounts,code,' . ($campaign->discount_id ?? 'NULL'),
        ]);

        $discount_code = $request->discount_option === 'manual' ? $request->discount_code : 'CAMP_' . strtoupper(uniqid());
        if ($campaign->discount_id) {
            $campaign->discount->update([
                'title' => 'تخفیف کمپین ' . $request->name,
                'code' => $discount_code,
            ]);
        } else {
            $discount = Discount::create([
                'title' => 'تخفیف کمپین ' . $request->name,
                'code' => $discount_code,
                'start_date' => now(),
                'end_date' => now()->addMonth(),
                'type' => 'percent',
                'amount' => 10,
                'lang' => app()->getLocale(),
                'published' => true,
            ]);
            $campaign->discount_id = $discount->id;
        }

        $campaign->update([
            'name' => $request->name,
            'calculation_type' => $request->calculation_type,
            'value' => $request->value,
            'points' => $request->points,
        ]);

        return redirect()->route('admin.campaigns.index')->with('success', 'کمپین با موفقیت ویرایش شد');
    }

    public function destroy($id)
    {
        $campaign = Campaign::findOrFail($id);
        $campaign->delete();
        return response()->json([
            'success' => true,
            'message' => 'کمپین با موفقیت حذف شد'
        ]);
    }

    public function sendSms(Request $request)
    {
        SendCampaignDiscount::dispatch();
        return response()->json([
            'success' => true,
            'message' => 'در حال ارسال پیامک به کاربران...'
        ]);
    }
}
