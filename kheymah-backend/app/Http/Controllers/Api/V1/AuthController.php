<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\Auth\LoginRequest;
use App\Http\Requests\Api\V1\Auth\RegisterRequest;
use App\Http\Resources\Api\V1\User\UserResource;
use App\Models\OneTimeCode;
use App\Models\Referral;
use Carbon\Carbon;
use Illuminate\Auth\Events\Registered;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    /**
     * @OA\Post(
     *     path="/v1/login",
     *     summary="Login a user",
     *     description="Authenticate user with username and password.",
     *     tags={"Authentication"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"mobile",},
     *             @OA\Property(property="mobile", type="string", example="09123456789"),
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful login",
     *         @OA\JsonContent(
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="token", type="string", example="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"),
     *                 @OA\Property(property="user", type="object",
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="username", type="string", example="testuser"),
     *                     @OA\Property(property="email", type="string", example="testuser@example.com")
     *                 )
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Invalid credentials",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="اطلاعات وارد شده اشتباه است")
     *         )
     *     )
     * )
     */
    public function login(Request $request)
    {
        $request->validate([
            'mobile' => 'required|exists:users,username',
        ], [
            'mobile.exists' => 'حساب کاربری با شماره موبایل ' . $request->mobile . ' وجود ندارد. لطفا ثبت نام کنید'
        ]);

        $user = User::where('username', $request->mobile)->first();

        PasswordResetLinkController::sendCode($user);
        return $this->respondSuccess(['message' => 'کد تأیید به شماره موبایل شما ارسال شد.',]);
    }

    /**
     * @OA\Post(
     *     path="/v1/login/confirm",
     *     summary="login confirm code",
     *     description="Confirm user login with a verification code sent to the user's mobile.",
     *     tags={"Authentication"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"mobile", "verify_code"},
     *             @OA\Property(property="mobile", type="string", example="09123456789"),
     *             @OA\Property(property="verify_code", type="string", example="123456")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful confirmation",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="success")
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Invalid verification code",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="کد وارد شده اشتباه است")
     *         )
     *     )
     * )
     */
    public function confirm(Request $request)
    {
        $request->validate([
            'mobile' => 'required|exists:users,username',
        ]);

        $user = User::where('username', $request->mobile)->first();
        $time = Carbon::now()->subMinutes(15);

        $request->validate([
            'verify_code' => [
                'required',
                Rule::exists('one_time_codes', 'code')->where(function ($query) use ($user, $time) {
                    $query->where('user_id', $user->id)->where('created_at', '>=', $time);
                }),
            ]
        ], [
            'verify_code.exists' => 'کد وارد شده اشتباه است'
        ]);
        Auth::loginUsingId($user->id, true);
        OneTimeCode::where('user_id', $user->id)->delete();

        return $this->returnLoginResponse(Auth::user(),$request);
    }

    /**
     * @OA\Post(
     *     path="/v1/register",
     *     summary="Register a new user",
     *     description="Create a new user account with required fields like first name, last name, and username. A verification code will be sent to the user's mobile.",
     *     tags={"Authentication"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"first_name", "last_name", "username"},
     *             @OA\Property(property="first_name", type="string", example="Ali", description="User's first name, must not contain special characters."),
     *             @OA\Property(property="last_name", type="string", example="Ahmadi", description="User's last name, must not contain special characters."),
     *             @OA\Property(property="username", type="string", example="09123456789", description="User's mobile number in 11-digit format starting with 09."),
     *             @OA\Property(property="device_name", type="string", example="test-device", description="Optional device name."),
     *             @OA\Property(property="referral_code", type="string", example="REF123", description="Optional referral code.")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Verification code sent",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="کد تأیید به شماره موبایل شما ارسال شد.")
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="اطلاعات وارد شده نامعتبر است"),
     *             @OA\Property(property="errors", type="object",
     *                 @OA\Property(property="first_name", type="array", @OA\Items(type="string", example="نام وارد شده نامعتبر است.")),
     *                 @OA\Property(property="last_name", type="array", @OA\Items(type="string", example="نام خانوادگی وارد شده نامعتبر است.")),
     *                 @OA\Property(property="username", type="array", @OA\Items(type="string", example="این شماره موبایل قبلاً ثبت شده است."))
     *             )
     *         )
     *     )
     * )
     */
    public function register(RegisterRequest $request)
    {
        $data = $request->validated();

        $data['referral_code'] = Referral::generateCode();
        $data['password'] = ''; // No password needed for now

        if ($request->referral_code && option('user_referral_enable', 0) == 1) {
            $data['referral_id'] = User::where('referral_code', $request->referral_code)->first()->id;
        }

        $user = User::create($data);

        event(new Registered($user));

        // Send verification code

        PasswordResetLinkController::sendCode($user);

        return $this->respondSuccess(['message' => 'کد تأیید به شماره موبایل شما ارسال شد.']);
    }

    /**
     * @OA\Post(
     *     path="/v1/register/confirm",
     *     summary="Confirm user registration with verification code",
     *     description="Confirm user registration with a verification code sent to the user's mobile.",
     *     tags={"Authentication"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"mobile", "verify_code"},
     *             @OA\Property(property="mobile", type="string", example="09123456789"),
     *             @OA\Property(property="verify_code", type="string", example="123456")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful registration confirmation",
     *         @OA\JsonContent(
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="token", type="string", example="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"),
     *                 @OA\Property(property="user", type="object",
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="first_name", type="string", example="Ali"),
     *                     @OA\Property(property="last_name", type="string", example="Ahmadi"),
     *                     @OA\Property(property="username", type="string", example="09123456789"),
     *                     @OA\Property(property="email", type="string", example="ali.ahmadi@example.com", nullable=true)
     *                 )
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Invalid verification code",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="کد وارد شده اشتباه است")
     *         )
     *     )
     * )
     */
    public function confirmRegister(Request $request)
    {
        $request->validate([
            'mobile' => 'required|exists:users,username',
        ]);

        $user = User::where('username', $request->mobile)->first();
        $time = Carbon::now()->subMinutes(15);

        $request->validate([
            'verify_code' => [
                'required',
                Rule::exists('one_time_codes', 'code')->where(function ($query) use ($user, $time) {
                    $query->where('user_id', $user->id)->where('created_at', '>=', $time);
                }),
            ]
        ], [
            'verify_code.exists' => 'کد وارد شده اشتباه است'
        ]);

        Auth::loginUsingId($user->id, true);
        OneTimeCode::where('user_id', $user->id)->delete();

        return $this->returnLoginResponse(Auth::user(), $request);
    }

    /**
     * @OA\Get(
     *     path="/v1/logout",
     *     summary="Log out the current user",
     *     description="Logs out the currently authenticated user by deleting their current access token.",
     *     tags={"Authentication"},
     *     @OA\Response(
     *         response=200,
     *         description="Successful logout",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="logout successful", description="Logout success message")
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthorized or no active session",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Unauthorized", description="Error message for unauthorized access or no active session.")
     *         )
     *     ),
     *     security={{"BearerAuth": {}}}
     * )
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return $this->respondSuccess('logout successfull');
    }

    /**
     * @OA\Post(
     *     path="/v1/change-password",
     *     summary="Change user password",
     *     description="Allows an authenticated user to change their password.",
     *     tags={"Authentication"},
     *     security={{"BearerAuth":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"prev_password", "password", "password_confirmation"},
     *             @OA\Property(property="prev_password", type="string", format="password", example="oldpassword123", description="Current password of the user."),
     *             @OA\Property(property="password", type="string", format="password", example="newpassword123", description="New password to be set (must be at least 8 characters)."),
     *             @OA\Property(property="password_confirmation", type="string", format="password", example="newpassword123", description="Confirmation of the new password.")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Password changed successfully",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", example="رمز عبور با موفقیت تغییر یافت")
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation failed",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="The given data was invalid."),
     *             @OA\Property(property="errors", type="object",
     *                 @OA\Property(property="prev_password", type="array",
     *                     @OA\Items(type="string", example="رمز عبور فعلی وارد شده اشتباه است")
     *                 ),
     *                 @OA\Property(property="password", type="array",
     *                     @OA\Items(type="string", example="The password must be at least 8 characters.")
     *                 )
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthorized",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Unauthenticated.")
     *         )
     *     )
     * )
     */
    public function changePassword(Request $request)
    {
        $this->validate($request, [
            'prev_password' => 'required',
            'password'      => 'required|min:8|confirmed'
        ]);

        if (!Hash::check($request->prev_password, $request->user()->password)) {
            throw ValidationException::withMessages(['prev_password' => 'رمز عبور فعلی وارد شده اشتباه است']);
        }

        $password = Hash::make($request->password);

        $request->user()->update([
            'password'       => $password,
            'remember_token' => Str::random(60),
        ]);

        $current_token = $request->user()->currentAccessToken();

        $request->user()->tokens()->where('id', '!=', $current_token->id)->delete();

        return $this->respondSuccess('رمز عبور با موفقیت تغییر یافت');
    }

    private function returnLoginResponse(User $user, Request $request)
    {
        $data = [
            'result' => [
                'token' => $user->createToken($request->device_name ?: 'unknown')->plainTextToken,
                'user'  => new UserResource($user)
            ],
        ];

        return $this->apiResponse($data);
    }
}
