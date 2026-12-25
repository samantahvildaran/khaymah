<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\User\UpdateUserAddressRequest;
use App\Http\Requests\Api\V1\User\UpdateUserRequest;
use App\Http\Resources\Api\V1\User\UserResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;


class UserController extends Controller
{

    /**
     * @OA\Get(
     *     path="/v1/user",
     *     summary="Get authenticated user information",
     *     description="Retrieve the details of the currently authenticated user.",
     *     tags={"User Management"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful response",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="name", type="string", example="John Doe"),
     *                 @OA\Property(property="email", type="string", example="johndoe@example.com"),
     *                 @OA\Property(property="created_at", type="string", format="date-time", example="2024-01-01T00:00:00.000Z"),
     *                 @OA\Property(property="updated_at", type="string", format="date-time", example="2024-01-01T00:00:00.000Z")
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthenticated",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Unauthenticated."),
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
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="exception", type="object",
     *                 @OA\Property(property="message", type="string", example="Exception message here"),
     *                 @OA\Property(property="file", type="string", example="/var/www/html/app/Http/Controllers/UserController.php"),
     *                 @OA\Property(property="line", type="integer", example=42),
     *                 @OA\Property(property="code", type="integer", example=500),
     *                 @OA\Property(property="trace", type="array", @OA\Items(type="string"))
     *             ),
     *             @OA\Property(property="error_code", type="integer", example=500)
     *         )
     *     )
     * )
     */
    public function user(User $user)
    {
        $user = auth()->user();

        return $this->respondWithResource(new UserResource($user));
    }

    /**
     * @OA\Get(
     *     path="/v1/user/info",
     *     summary="Get user info",
     *     description="Retrieve the details of the user.",
     *     tags={"User Management"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful response",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="name", type="string", example="John Doe"),
     *                 @OA\Property(property="email", type="string", example="johndoe@example.com"),
     *                 @OA\Property(property="created_at", type="string", format="date-time", example="2024-01-01T00:00:00.000Z"),
     *                 @OA\Property(property="updated_at", type="string", format="date-time", example="2024-01-01T00:00:00.000Z")
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthenticated",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Unauthenticated."),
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
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="exception", type="object",
     *                 @OA\Property(property="message", type="string", example="Exception message here"),
     *                 @OA\Property(property="file", type="string", example="/var/www/html/app/Http/Controllers/UserController.php"),
     *                 @OA\Property(property="line", type="integer", example=42),
     *                 @OA\Property(property="code", type="integer", example=500),
     *                 @OA\Property(property="trace", type="array", @OA\Items(type="string"))
     *             ),
     *             @OA\Property(property="error_code", type="integer", example=500)
     *         )
     *     )
     * )
     */
    public function userInfo(Request $request)
    {
        // بررسی اینکه کاربر وارد شده است
        if (Auth::check()) {
            return $this->respondWithResource(new UserResource($request->user()));

        }

        return response()->json(['message' => 'Unauthorized'], 401);
    }

    /**
     * @OA\Post(
     *     path="/v1/user",
     *     summary="Update authenticated user information",
     *     description="Update the details of the currently authenticated user.",
     *     tags={"User Management"},
     *     security={{"BearerAuth":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="first_name", type="string", example="Ali", description="The updated first name of the user."),
     *             @OA\Property(property="last_name", type="string", example="Ahmadi", description="The updated last name of the user."),
     *             @OA\Property(property="username", type="string", example="09123456789", description="The updated username, must be an 11-digit mobile number."),
     *             @OA\Property(property="email", type="string", example="ali.ahmadi@example.com", nullable=true, description="The updated email address of the user.")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful response",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="first_name", type="string", example="Ali"),
     *                 @OA\Property(property="last_name", type="string", example="Ahmadi"),
     *                 @OA\Property(property="username", type="string", example="09123456789"),
     *                 @OA\Property(property="email", type="string", example="ali.ahmadi@example.com"),
     *                 @OA\Property(property="created_at", type="string", format="date-time", example="2024-01-01T00:00:00.000Z"),
     *                 @OA\Property(property="updated_at", type="string", format="date-time", example="2024-01-01T12:00:00.000Z")
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Validation error."),
     *             @OA\Property(property="errors", type="object",
     *                 @OA\Property(property="first_name", type="array", @OA\Items(type="string", example="The first name field is required.")),
     *                 @OA\Property(property="last_name", type="array", @OA\Items(type="string", example="The last name field is required.")),
     *                 @OA\Property(property="username", type="array", @OA\Items(type="string", example="The username has already been taken.")),
     *                 @OA\Property(property="email", type="array", @OA\Items(type="string", example="The email has already been taken."))
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthenticated",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Unauthenticated."),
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
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="exception", type="object",
     *                 @OA\Property(property="message", type="string", example="Exception message here"),
     *                 @OA\Property(property="file", type="string", example="/var/www/html/app/Http/Controllers/UserController.php"),
     *                 @OA\Property(property="line", type="integer", example=42),
     *                 @OA\Property(property="code", type="integer", example=500),
     *                 @OA\Property(property="trace", type="array", @OA\Items(type="string"))
     *             ),
     *             @OA\Property(property="error_code", type="integer", example=500)
     *         )
     *     )
     * )
     */
    public function update(UpdateUserRequest $request)
    {
        $user = $request->user();
        $data = $request->validated();
        if ($request->hasFile('image')) {
            if (!empty($user->image)){
                Storage::disk('public')->delete('uploads/' . $user->image);
            }
            $fileName = 'users/' . time() . '_image.' . $request->file('image')->getClientOriginalExtension();
            $data['image'] = $fileName;
            $request->file('image')->storeAs('uploads/', $fileName, 'public');
        }

        $user->update($data);

        return $this->respondWithResource(new UserResource($user));
    }

    /**
     * @OA\Put(
     *     path="/v1/user/address",
     *     summary="Update authenticated user address",
     *     description="Update the address details of the currently authenticated user.",
     *     tags={"User Management"},
     *     security={{"BearerAuth":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="province_id", type="integer", example=1, description="The ID of the province."),
     *             @OA\Property(property="city_id", type="integer", example=10, description="The ID of the city."),
     *             @OA\Property(property="postal_code", type="string", example="1234567890", description="The postal code of the address."),
     *             @OA\Property(property="address", type="string", example="123 Main St, Apt 4B", description="The detailed address.")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful response",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="message", type="string", nullable=true, example=null),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="province_id", type="integer", example=1),
     *                 @OA\Property(property="city_id", type="integer", example=10),
     *                 @OA\Property(property="postal_code", type="string", example="1234567890"),
     *                 @OA\Property(property="address", type="string", example="123 Main St, Apt 4B"),
     *                 @OA\Property(property="created_at", type="string", format="date-time", example="2024-01-01T00:00:00.000Z"),
     *                 @OA\Property(property="updated_at", type="string", format="date-time", example="2024-01-01T12:00:00.000Z")
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Validation error."),
     *             @OA\Property(property="errors", type="object",
     *                 @OA\Property(property="province_id", type="array", @OA\Items(type="string", example="The province id field is required.")),
     *                 @OA\Property(property="city_id", type="array", @OA\Items(type="string", example="The city id field is required.")),
     *                 @OA\Property(property="postal_code", type="array", @OA\Items(type="string", example="The postal code field is required.")),
     *                 @OA\Property(property="address", type="array", @OA\Items(type="string", example="The address field is required."))
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthenticated",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Unauthenticated."),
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
     *             @OA\Property(property="result", type="null", example=null),
     *             @OA\Property(property="exception", type="object",
     *                 @OA\Property(property="message", type="string", example="Exception message here"),
     *                 @OA\Property(property="file", type="string", example="/var/www/html/app/Http/Controllers/Api/V1/UserController.php"),
     *                 @OA\Property(property="line", type="integer", example=42),
     *                 @OA\Property(property="code", type="integer", example=500),
     *                 @OA\Property(property="trace", type="array", @OA\Items(type="string"))
     *             ),
     *             @OA\Property(property="error_code", type="integer", example=500)
     *         )
     *     )
     * )
     */
    public function updateAddress(UpdateUserAddressRequest $request)
    {
        $user = $request->user();
        $data = $request->validated();
        $address =  $user->address();
        if (!$address) {
            $address = auth()->user()->address()->create([
                'province_id' => $request->province_id,
                'city_id'     => $request->city_id,
                'postal_code' => $request->postal_code,
                'address'     => $request->address,
            ]);
        } else {
            $address->update([
                'province_id' => $request->province_id,
                'city_id'     => $request->city_id,
                'postal_code' => $request->postal_code,
                'address'     => $request->address,
            ]);
        }
        $user->load('address');

        return $this->respondWithResource(new UserResource($user));
    }
}
