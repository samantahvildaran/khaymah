<?php

namespace App\Jobs;

use App\Models\User;
use App\Models\LoyaltyPoint;
use App\Models\Campaign;
use App\Services\SmsIppannelSender;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class SendCampaignDiscount implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct()
    {
        //
    }

    public function handle(): void
    {
        User::where('customer_club', 'true')->chunk(100, function ($users) {
            foreach ($users as $user) {
//                $userPoints = $this->calculateUserPoints($user);
                Log::info('calculate user points: ' . $user->point_club);
                $campaign = $this->getEligibleCampaign($user->point_club);
                Log::info('find campaign : ' . $campaign);

                if ($campaign && $campaign->discount) {
                    $discountCode = $campaign->discount->code;

                    $this->sendSms($user,$discountCode,$campaign);
                }
            }
        });
    }

    /**
     * محاسبه امتیاز کاربر
     */
    private function calculateUserPoints(User $user): int
    {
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

    /**
     * پیدا کردن کمپین مناسب
     */
    private function getEligibleCampaign(int $userPoints): ?Campaign
    {
        return Campaign::where('points', '<=', $userPoints)
            ->orderBy('points', 'desc')
            ->first();
    }

    private function sendSms(User $user,$discountCode,$campaign): void
    {
        (new SmsIppannelSender())->send([
           'full-name' => $user->first_name . ' ' . $user->last_name,
           'campaign' => $campaign->name,
           'discount' => $discountCode,
        ],$user->username);

    }
}
