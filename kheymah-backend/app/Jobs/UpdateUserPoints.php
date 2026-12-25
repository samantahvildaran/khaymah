<?php

namespace App\Jobs;

use App\Http\Controllers\Back\LoyaltyPointController;
use App\Models\Campaign;
use App\Models\User;
use App\Models\LoyaltyPoint;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class UpdateUserPoints implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        //
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        User::where('customer_club', 'true')->chunk(50, function ($users) {
            foreach ($users as $user) {
                (new LoyaltyPointController())->calculatePoint($user);
            }
        });
    }


}
