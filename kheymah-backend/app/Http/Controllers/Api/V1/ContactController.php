<?php

namespace App\Http\Controllers\Api\V1;

use App\Events\ContactCreated as EventsContactCreated;
use App\Http\Controllers\Controller;
use App\Models\Contact;
use App\Models\User;
use App\Notifications\Contact\ContactCreated;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class ContactController extends Controller
{

    /**
     * @OA\Post(
     *     path="/v1/contact",
     *     summary="Store a new contact message",
     *     description="Store a new contact message and notify admins.",
     *     tags={"Contact Management"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="John Doe"),
     *             @OA\Property(property="phone", type="string", example="john.doe@example.com"),
     *             @OA\Property(property="subject", type="string", example="Subject of the message"),
     *             @OA\Property(property="message", type="string", example="Message content here")
     *         )
     *     ),
     *      @OA\Response(
     *          response=200,
     *          description="Successful response",
     *           @OA\JsonContent(
     *           @OA\Property(property="success", type="boolean", example=true),
     *          @OA\Property(property="message", type="string", example="عملیات موقثیت امیز بود")
     *      )
     *  ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthenticated",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="error_code", type="integer", example=401)
     *         )
     *     ),
     *     @OA\Response(
     *         response=500,
     *         description="Server error",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Server error."),
     *             @OA\Property(property="exception", type="object",
     *                 @OA\Property(property="message", type="string", example="Exception message here"),
     *                 @OA\Property(property="file", type="string", example="/var/www/html/app/Http/Controllers/Api/V1/ContactController.php"),
     *                 @OA\Property(property="line", type="integer", example=42),
     *                 @OA\Property(property="code", type="integer", example=500),
     *                 @OA\Property(property="trace", type="array", @OA\Items(type="string"))
     *             ),
     *             @OA\Property(property="error_code", type="integer", example=500)
     *         )
     *     )
     * )
     */

    public function store(Request $request)
    {
        $this->validate($request, [
            'name'    => 'required|string|max:191',
            'phone'   => 'required|string|max:11',
            'subject' => 'required|string|max:191',
            'message' => 'required|string|max:2000',
            'arcaptcha-token' => 'arcaptcha',

        ]);

        $contact = Contact::create([
            'name'    => $request->name,
            'mobile'   => $request->phone,
            'subject' => $request->subject,
            'message' => $request->message,
            'lang'    => app()->getLocale(),
        ]);

        $admins = User::whereIn('level', ['admin', 'creator'])->get();
        Notification::send($admins, new ContactCreated($contact));

        event(new EventsContactCreated($contact));

        return response()->json([
            'success' => true,
            'message' => 'عملیات موفقیت امیز بود'
        ]);
    }}
