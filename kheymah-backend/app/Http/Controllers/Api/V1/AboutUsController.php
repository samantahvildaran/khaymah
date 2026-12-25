<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\AboutUs;
use App\Models\ContactInfo;
use App\Models\Certificate;
use App\Models\Client;
use App\Models\CustomerReview;
use App\Models\Faq;
use App\Models\History;
use App\Models\Personnel;
use App\Models\Achievement;
use App\Models\Store;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AboutUsController extends Controller
{
    /**
     * @OA\Get(
     *     path="/v1/about-us",
     *     summary="Get About Us information",
     *     description="Retrieve all About Us related data including descriptions, contact info, certificates, clients, personnel, and achievements.",
     *     tags={"About Us"},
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
     *                     @OA\Property(property="name", type="string", nullable=true, example="Company Name"),
     *                     @OA\Property(property="sales_phone", type="string", nullable=true, example="+989123456789"),
     *                     @OA\Property(property="support_phone", type="string", nullable=true, example="+989123456789"),
     *                     @OA\Property(property="office_phone", type="string", nullable=true, example="+989123456789"),
     *                     @OA\Property(property="mobile_phone", type="string", nullable=true, example="+989123456789"),
     *                     @OA\Property(property="main_address", type="string", nullable=true, example="123 Main St, City"),
     *                     @OA\Property(property="secondary_address", type="string", nullable=true, example="456 Elm St, City"),
     *                     @OA\Property(property="image1", type="string", nullable=true, example="http://example.com/storage/images/image1.jpg"),
     *                     @OA\Property(property="image2", type="string", nullable=true, example="http://example.com/storage/images/image2.jpg"),
     *                     @OA\Property(property="image3", type="string", nullable=true, example="http://example.com/storage/images/image3.jpg"),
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
    public function index(Request $request)
    {
        $about = AboutUs::first() ?? new AboutUs();
        $contact = ContactInfo::first() ?? new ContactInfo();
        $certificates = Certificate::all();
        $clients = Client::all();
        $personnel = Personnel::all();
        $achievements = Achievement::all();
        $stores = Store::all(); // اضافه کردن مدل Store
        $faqs = Faq::all(); // اضافه کردن مدل Store
        $histories = History::all();
        $customer_reviews =CustomerReview::all();

        $response = [
            'success' => true,
            'message' => null,
            'about' => [
                'short_description' => $about->short_description,
                'full_description' => $about->full_description,
                'slogan' => $about->slogan,
                'middle_image' => $about->middle_image ? asset('uploads/' . $about->middle_image) : null,
                'teaser_video' => $about->teaser_video ? asset('uploads/' . $about->teaser_video) : null,
                'cover_video' => $about->cover_video ? asset('uploads/' . $about->cover_video) : null,
            ],
            'contact' => [
                'name' => $contact->name,
                'sales_phone' => $contact->sales_phone,
                'support_phone' => $contact->support_phone,
                'office_phone' => $contact->office_phone,
                'mobile_phone' => $contact->mobile_phone,
                'main_address' => $contact->main_address,
                'secondary_address' => $contact->secondary_address,
                'image1' => $contact->image1 ? asset('uploads/' . $contact->image1) : null,
                'image2' => $contact->image2 ? asset('uploads/' . $contact->image2) : null,
                'image3' => $contact->image3 ? asset('uploads/' . $contact->image3) : null,
                'social_media' => json_decode($contact->social_media, true) ?? [],
            ],
            'certificates' => $certificates->map(function ($cert) {
                return [
                    'title' => $cert->title,
                    'image' => $cert->image ? asset('uploads/'.  $cert->image) : null,
                ];
            })->toArray(),
            'customer_review' => $customer_reviews->map(function ($customer_review) {
                return [
                    'name' => $customer_review->name,
                    'short_description' => $customer_review->short_description,
                    'description' => $customer_review->description,
                    'image' => $customer_review->image ? asset('uploads/'.  $customer_review->image) : null,
                ];
            })->toArray(),
            'clients' => $clients->map(function ($client) {
                return [
                    'logo' => $client->logo ? asset('uploads/' . $client->logo) : null,
                ];
            })->toArray(),
            'personnel' => $personnel->map(function ($person) {
                return [
                    'name' => $person->name,
                    'position' => $person->position,
                    'image' => $person->image ? asset('uploads/' . $person->image) : null,
                ];
            })->toArray(),
            'achievements' => $achievements->map(function ($achievement) {
                return [
                    'title' => $achievement->title,
                    'value' => $achievement->value,
                ];
            })->toArray(),
            'stores' => $stores->map(function ($store) {
                return [
                    'name' => $store->name,
                    'image' => $store->image ? asset('uploads/' . $store->image) : null,
                    'phone' => $store->phone,
                    'address' => $store->address,
                    'postal_code' => $store->postal_code,
                    'email' => $store->email,
                    'location' => $store->location,
                ];
            })->toArray(),
            'faqs' => $faqs->map(function ($faq) {
                return [
                    'question' => $faq->question,
                    'answer' => $faq->answer,
                ];
            })->toArray(),
            'histories' => $histories->map(function ($history) {
                return [
                    'number' => $history->number,
                    'title' => $history->title,
                    'subtitle' => $history->subtitle,
                ];
            })->toArray(),
        ];
        return response()->json($response, 200);
    }
}
