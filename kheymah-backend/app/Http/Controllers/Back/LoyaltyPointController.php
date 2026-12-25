<?php

namespace App\Http\Controllers\Back;

use App\Http\Controllers\Controller;
use App\Jobs\UpdateUserPoints;
use App\Models\Campaign;
use App\Models\LoyaltyPoint;
use App\Models\User;
use Illuminate\Http\Request;

class LoyaltyPointController extends Controller
{
    public function manage(Request $request)
    {
        $point = LoyaltyPoint::first();

        if ($request->isMethod('post')) {
            $request->validate([
                'point' => 'required|numeric|min:0',
                'per_amount' => 'required|numeric|min:1',
            ]);

            if ($point) {
                // به‌روزرسانی
                $point->update([
                    'point' => $request->point,
                    'per_amount' => $request->per_amount,
                ]);
                UpdateUserPoints::dispatch();
                return redirect()->back()->with('success', 'امتیاز با موفقیت به‌روزرسانی شد');
            } else {
                // ایجاد برای بار اول
                LoyaltyPoint::create([
                    'point' => $request->point,
                    'per_amount' => $request->per_amount,
                ]);
                return redirect()->back()->with('success', 'امتیاز با موفقیت ایجاد شد');
            }
        }

        return view('back.loyalty-points.manage', compact('point'));
    }

    public function calculatePoint(User $user)
    {
            if ($user->customer_club == 'true') {
                $loyalty = LoyaltyPoint::query()->first();

                $price = $user->orders()->where('status', 'paid')->sum('price');

                if ($price >= $loyalty->per_amount) {
                    $userPoints = floor($price / $loyalty->per_amount) * $loyalty->point;
                } else {
                    $userPoints = 0;
                }
                $user->update(['point_club' => $userPoints]);
                return $userPoints;
            }
            return null;
    }
}
