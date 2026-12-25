<?php

namespace App\Services;

use Illuminate\Support\Facades\Log;

class SmsIppannelSender
{
    public function send(array $input_data,$mobile)
    {
        $username = option('SMS_PANEL_USERNAME');
        $password = option('SMS_PANEL_PASSWORD');
        $from = option('SMS_PANEL_FROM');

        $url      = "https://ippanel.com/patterns/pattern?username="
            . $username . "&password=" . urlencode($password)
            . "&from=".$from."&to=" . $mobile .
             "&input_data=" . urlencode(json_encode($input_data))
            . "&pattern_code=gaa67m8c1nc5gx0";
        $handler = curl_init($url);
        curl_setopt($handler, CURLOPT_CUSTOMREQUEST, "POST");
        curl_setopt($handler, CURLOPT_POSTFIELDS, $input_data);
        curl_setopt($handler, CURLOPT_RETURNTRANSFER, true);
        $response = curl_exec($handler);
    }
}
