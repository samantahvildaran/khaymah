<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CampaignController extends Controller
{
    /**
     * @OA\Get(
     *     path="/v1/campaign",
     *     summary="Get list ot campaigns",
     *     description="Retrieve all campaigns related data including descriptions, contact info, certificates, clients, personnel, and achievements.",
     *     tags={"Campaign"},
     *     @OA\Response(
     *         response=200,
     *         description="Successful retrieval of About Us data",
     *         @OA\JsonContent(
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="about", type="object",
     *                     @OA\Property(property="short_description", type="string", nullable=true, example="A short description"),
     *                     @OA\Property(property="full_description", type="string", nullable=true, example="A detailed description"),
     *                     @OA\Property(property="slogan", type="string", nullable=true, example="Our brand slogan"),
     *                     @OA\Property(property="middle_image", type="string", nullable=true, example="http://example.com/storage/images/middle.jpg"),
     *                     @OA\Property(property="teaser_video", type="string", nullable=true, example="http://example.com/storage/videos/teaser.mp4")
     *                 ),
     *                 @OA\Property(property="contact", type="object",
     *                     @OA\Property(property="email", type="string", nullable=true, example="info@example.com"),
     *                     @OA\Property(property="phone", type="string", nullable=true, example="+989123456789"),
     *                     @OA\Property(property="address", type="string", nullable=true, example="123 Main St, City"),
     *                     @OA\Property(property="social_media", type="object",
     *                         @OA\Property(property="twitter", type="string", example="twitter://user?screen_name=testuser"),
     *                         @OA\Property(property="instagram", type="string", example="instagram://user?username=testuser")
     *                     )
     *                 ),
     *                 @OA\Property(property="certificates", type="array",
     *                     @OA\Items(
     *                         @OA\Property(property="title", type="string", example="Certificate Title"),
     *                         @OA\Property(property="image", type="string", nullable=true, example="http://example.com/storage/certificates/cert1.jpg")
     *                     )
     *                 ),
     *                 @OA\Property(property="clients", type="array",
     *                     @OA\Items(
     *                         @OA\Property(property="logo", type="string", nullable=true, example="http://example.com/storage/clients/logo1.jpg")
     *                     )
     *                 ),
     *                 @OA\Property(property="personnel", type="array",
     *                     @OA\Items(
     *                         @OA\Property(property="name", type="string", example="John Doe"),
     *                         @OA\Property(property="position", type="string", example="Developer"),
     *                         @OA\Property(property="image", type="string", nullable=true, example="http://example.com/storage/personnel/john.jpg")
     *                     )
     *                 ),
     *                 @OA\Property(property="achievements", type="array",
     *                     @OA\Items(
     *                         @OA\Property(property="title", type="string", example="Best Company Award"),
     *                         @OA\Property(property="value", type="string", example="2023")
     *                     )
     *                 )
     *             ),
     *             @OA\Property(property="status", type="string", example="success")
     *         )
     *     ),
     *     @OA\Response(
     *         response=500,
     *         description="Server error",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="string", example="error"),
     *             @OA\Property(property="message", type="string", example="خطایی در سرور رخ داده است")
     *         )
     *     )
     * )
     */
    public function index(){
        $campaigns = Campaign::all();
        return $this->apiResponse($campaigns);
    }
    /**
     * @OA\Post(
     *     path="/v1/customer-club/join",
     *     summary="Join Customer Club",
     *     description="Allow a registered user to join the customer club by validating their mobile number.",
     *     tags={"Customer Club"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="mobile", type="string", example="09123456789", description="User's mobile number")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successfully joined the customer club",
     *         @OA\JsonContent(
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="message", type="string", example="شما با موفقیت به باشگاه مشتریان پیوستید")
     *             ),
     *             @OA\Property(property="status", type="string", example="success")
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Validation error or user not found",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="string", example="error"),
     *             @OA\Property(property="message", type="string", example="شماره موبایل معتبر نیست یا کاربر یافت نشد")
     *         )
     *     ),
     *     @OA\Response(
     *         response=500,
     *         description="Server error",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="string", example="error"),
     *             @OA\Property(property="message", type="string", example="خطایی در سرور رخ داده است")
     *         )
     *     )
     * )
     */
    public function joinCustomerClub(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'mobile' => [
                'required',
                'string',
                'regex:/^09[0-9]{9}$/', // باید با 09 شروع بشه و 11 رقم باشه
                'size:11', // دقیقاً 11 کاراکتر
            ],
        ], [
            'mobile.required' => 'شماره موبایل الزامی است.',
            'mobile.string' => 'شماره موبایل باید رشته باشد.',
            'mobile.regex' => 'شماره موبایل باید با 09 شروع شود و 11 رقم باشد.',
            'mobile.size' => 'شماره موبایل باید دقیقاً 11 رقم باشد.',
        ]);

        if ($validator->fails()) {
            return $this->apiResponse(null, 'error', $validator->errors()->first(), 400);
        }

        // چک کردن وجود کاربر با این شماره
        $user = User::where('phone', $request->mobile)->first();

        if (!$user) {
            return $this->respondError('کاربری با این شماره موبایل یافت نشد.',  );
        }

        // چک کردن اینکه قبلاً عضو باشگاه نشده باشه
        if ($user->customer_club) {
            return $this->respondError('شما قبلاً عضو باشگاه مشتریان هستید.',  );
        }

        // به‌روزرسانی وضعیت عضویت
        $user->update(['customer_club' => true]);

        return $this->respondSuccess('شما با موفقیت به باشگاه مشتریان پیوستید');
    }
}
