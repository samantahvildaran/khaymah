<?php

namespace App\Http\Controllers\Back;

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
    public function index()
    {
        $about = AboutUs::first();
        $contact = ContactInfo::first();
        $certificates = Certificate::all();
        $clients = Client::all();
        $personnel = Personnel::all();
        $stores = Store::all();
        $achievements = Achievement::all();
        $faqs = Faq::all();
        $histories = History::all();
        $customer_reviews = CustomerReview::all();

        return view('back.about-us', compact('about', 'contact', 'certificates', 'clients', 'personnel', 'stores', 'achievements', 'faqs', 'histories', 'customer_reviews'));
    }

    public function update(Request $request)
    {
        $request->validate([
            'short_description' => 'nullable|string|max:1000',
            'full_description' => 'nullable|string|max:10000',
            'slogan' => 'nullable|string|max:255',
            'name' => 'nullable|string|max:255',
            'sales_phone' => 'nullable|string|max:20',
            'support_phone' => 'nullable|string|max:20',
            'office_phone' => 'nullable|string|max:20',
            'mobile_phone' => 'nullable|string|max:20',
            'main_address' => 'nullable|string|max:500',
            'secondary_address' => 'nullable|string|max:500',
            'image1' => 'nullable|image|max:2048',
            'image2' => 'nullable|image|max:2048',
            'image3' => 'nullable|image|max:2048',
            'customer_reviews.*.name' => 'nullable|string|max:255',
            'customer_reviews.*.short_description' => 'nullable|string|max:1000',
            'customer_reviews.*.description' => 'nullable|string|max:5000',
            'customer_reviews.*.image' => 'nullable|image|max:2048',
            'customer_reviews.*.date' => 'nullable|date',
            'middle_image' => 'nullable|image|max:2048',
            'teaser_video' => 'nullable|mimes:mp4', // محدودیت حجم حذف شد
            'cover_video' => 'nullable|image|max:2048', // اعتبارسنجی برای cover_video
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
            'social_media_keys.*' => 'nullable|string',
            'social_media_values.*' => 'nullable|string',
            'certificates.*.title' => 'nullable|string|max:255',
            'certificates.*.image' => 'nullable|image|max:2048',
            'clients.*.logo' => 'nullable|image|max:2048',
            'personnel.*.name' => 'nullable|string|max:255',
            'personnel.*.position' => 'nullable|string|max:255',
            'personnel.*.image' => 'nullable|image|max:2048',
            'achievements.*.title' => 'nullable|string|max:255',
            'achievements.*.value' => 'nullable|string|max:255',
            'stores.*.name' => 'nullable|string|max:255',
            'stores.*.image' => 'nullable|image|max:2048',
            'stores.*.phone' => 'nullable|string|max:20',
            'stores.*.address' => 'nullable|string|max:500',
            'stores.*.postal_code' => 'nullable|string|max:10',
            'stores.*.email' => 'nullable|email|max:255',
            'stores.*.location' => 'nullable|string|max:500',
            'faqs.*.question' => 'nullable|string|max:255',
            'faqs.*.answer' => 'nullable|string|max:255',
            'histories.*.number' => 'nullable|integer|min:0',
            'histories.*.title' => 'nullable|string|max:255',
            'histories.*.subtitle' => 'nullable|string|max:255',
        ]);

        // About Us
        $about = AboutUs::first() ?? new AboutUs();
        $about->fill($request->only(['short_description', 'full_description', 'slogan']));

        // Handle middle_image
        if ($request->hasFile('middle_image')) {
            if ($about->middle_image && Storage::disk('public')->exists('uploads/' . $about->middle_image)) {
                Storage::disk('public')->delete('uploads/' . $about->middle_image);
            }
            $fileName = 'about/' . time() . '_middle.' . $request->file('middle_image')->getClientOriginalExtension();
            $request->file('middle_image')->storeAs('uploads/', $fileName, 'public');
            $about->middle_image = $fileName;
        } elseif ($request->input('remove_middle_image') && $about->middle_image) {
            Storage::disk('public')->delete('uploads/' . $about->middle_image);
            $about->middle_image = null;
        }

        // Handle teaser_video
        if ($request->hasFile('teaser_video')) {
            if ($about->teaser_video && Storage::disk('public')->exists('uploads/' . $about->teaser_video)) {
                Storage::disk('public')->delete('uploads/' . $about->teaser_video);
            }
            $fileName = 'about/' . time() . '_teaser.' . $request->file('teaser_video')->getClientOriginalExtension();
            $request->file('teaser_video')->storeAs('uploads/', $fileName, 'public');
            $about->teaser_video = $fileName;
        } elseif ($request->input('remove_teaser_video') && $about->teaser_video) {
            Storage::disk('public')->delete('uploads/' . $about->teaser_video);
            $about->teaser_video = null;
        }

        // Handle cover_video
        if ($request->hasFile('cover_video')) {
            if ($about->cover_video && Storage::disk('public')->exists('uploads/' . $about->cover_video)) {
                Storage::disk('public')->delete('uploads/' . $about->cover_video);
            }
            $fileName = 'about/' . time() . '_cover.' . $request->file('cover_video')->getClientOriginalExtension();
            $request->file('cover_video')->storeAs('uploads/', $fileName, 'public');
            $about->cover_video = $fileName;
        } elseif ($request->input('remove_cover_video') && $about->cover_video) {
            Storage::disk('public')->delete('uploads/' . $about->cover_video);
            $about->cover_video = null;
        }

        $about->save();

        // Contact Info
        $contact = ContactInfo::first() ?? new ContactInfo();
        $contact->fill($request->only([
            'name',
            'sales_phone',
            'support_phone',
            'office_phone',
            'mobile_phone',
            'main_address',
            'secondary_address'
        ]));

        // Handle image1
        if ($request->hasFile('image1')) {
            if ($contact->image1 && Storage::disk('public')->exists('uploads/' . $contact->image1)) {
                Storage::disk('public')->delete('uploads/' . $contact->image1);
            }
            $fileName = 'contact/' . time() . '_image1.' . $request->file('image1')->getClientOriginalExtension();
            $request->file('image1')->storeAs('uploads/', $fileName, 'public');
            $contact->image1 = $fileName;
        } elseif ($request->input('remove_image1') && $contact->image1) {
            Storage::disk('public')->delete('uploads/' . $contact->image1);
            $contact->image1 = null;
        }

        // Handle image2
        if ($request->hasFile('image2')) {
            if ($contact->image2 && Storage::disk('public')->exists('uploads/' . $contact->image2)) {
                Storage::disk('public')->delete('uploads/' . $contact->image2);
            }
            $fileName = 'contact/' . time() . '_image2.' . $request->file('image2')->getClientOriginalExtension();
            $request->file('image2')->storeAs('uploads/', $fileName, 'public');
            $contact->image2 = $fileName;
        } elseif ($request->input('remove_image2') && $contact->image2) {
            Storage::disk('public')->delete('uploads/' . $contact->image2);
            $contact->image2 = null;
        }

        // Handle image3
        if ($request->hasFile('image3')) {
            if ($contact->image3 && Storage::disk('public')->exists('uploads/' . $contact->image3)) {
                Storage::disk('public')->delete('uploads/' . $contact->image3);
            }
            $fileName = 'contact/' . time() . '_image3.' . $request->file('image3')->getClientOriginalExtension();
            $request->file('image3')->storeAs('uploads/', $fileName, 'public');
            $contact->image3 = $fileName;
        } elseif ($request->input('remove_image3') && $contact->image3) {
            Storage::disk('public')->delete('uploads/' . $contact->image3);
            $contact->image3 = null;
        }

        if ($request->has('social_media_keys')) {
            $socialMedia = [];
            foreach ($request->social_media_keys as $index => $key) {
                if (!empty($key) && !empty($request->social_media_values[$index])) {
                    $socialMedia[$key] = $request->social_media_values[$index];
                }
            }
            $contact->social_media = json_encode($socialMedia);
        }
        $contact->save();

        // Certificates
        $existingCertificateIds = [];
        if ($request->has('certificates')) {
            foreach ($request->certificates as $key => $cert) {
                $certificate = is_numeric($key) ? Certificate::find($key) : new Certificate();
                if (!$certificate && is_numeric($key)) continue;

                $certificate->title = $cert['title'] ?? null;
                if ($request->hasFile("certificates.{$key}.image")) {
                    if ($certificate->image && Storage::disk('public')->exists('uploads/' . $certificate->image)) {
                        Storage::disk('public')->delete('uploads/' . $certificate->image);
                    }
                    $fileName = 'certificates/' . time() . '_cert_' . $key . '.' . $request->file("certificates.{$key}.image")->getClientOriginalExtension();
                    $request->file("certificates.{$key}.image")->storeAs('uploads/', $fileName, 'public');
                    $certificate->image = $fileName;
                } elseif (isset($cert['remove_image']) && $certificate->image) {
                    Storage::disk('public')->delete('uploads/' . $certificate->image);
                    $certificate->image = null;
                }
                if ($certificate->title || $certificate->image) {
                    $certificate->save();
                    $existingCertificateIds[] = $certificate->id;
                }
            }
        }
        Certificate::whereNotIn('id', $existingCertificateIds)->get()->each(function ($cert) {
            if ($cert->image && Storage::disk('public')->exists('uploads/' . $cert->image)) {
                Storage::disk('public')->delete('uploads/' . $cert->image);
            }
            $cert->delete();
        });

        // Clients
        $existingClientIds = [];
        if ($request->has('clients')) {
            foreach ($request->clients as $key => $clientData) {
                $client = is_numeric($key) ? Client::find($key) : new Client();
                if (!$client && is_numeric($key)) continue;

                if ($request->hasFile("clients.{$key}.logo")) {
                    if ($client->logo && Storage::disk('public')->exists('uploads/' . $client->logo)) {
                        Storage::disk('public')->delete('uploads/' . $client->logo);
                    }
                    $fileName = 'clients/' . time() . '_client_' . $key . '.' . $request->file("clients.{$key}.logo")->getClientOriginalExtension();
                    $request->file("clients.{$key}.logo")->storeAs('uploads/', $fileName, 'public');
                    $client->logo = $fileName;
                } elseif (isset($clientData['remove_logo']) && $client->logo) {
                    Storage::disk('public')->delete('uploads/' . $client->logo);
                    $client->logo = null;
                }
                if (isset($client->logo) || !empty($clientData)) {
                    $client->save();
                    $existingClientIds[] = $client->id;
                }
            }
            Client::whereNotIn('id', $existingClientIds)->get()->each(function ($client) {
                if ($client->logo && Storage::disk('public')->exists('uploads/' . $client->logo)) {
                    Storage::disk('public')->delete('uploads/' . $client->logo);
                }
                $client->delete();
            });
        }

        // Customer Reviews
        $existingReviewIds = [];
        if ($request->has('customer_reviews')) {
            foreach ($request->customer_reviews as $key => $review) {
                $customerReview = is_numeric($key) ? CustomerReview::find($key) : new CustomerReview();
                if (!$customerReview && is_numeric($key)) continue;

                $customerReview->name = $review['name'] ?? null;
                $customerReview->short_description = $review['short_description'] ?? null;
                $customerReview->description = $review['description'] ?? null;

                if ($request->hasFile("customer_reviews.{$key}.image")) {
                    if ($customerReview->image && Storage::disk('public')->exists('uploads/' . $customerReview->image)) {
                        Storage::disk('public')->delete('uploads/' . $customerReview->image);
                    }
                    $fileName = 'customer_reviews/' . time() . '_review_' . $key . '.' . $request->file("customer_reviews.{$key}.image")->getClientOriginalExtension();
                    $request->file("customer_reviews.{$key}.image")->storeAs('uploads/', $fileName, 'public');
                    $customerReview->image = $fileName;
                } elseif (isset($review['remove_image']) && $customerReview->image) {
                    Storage::disk('public')->delete('uploads/' . $customerReview->image);
                    $customerReview->image = null;
                }

                if ($customerReview->name || $customerReview->short_description || $customerReview->description || $customerReview->image) {
                    $customerReview->save();
                    $existingReviewIds[] = $customerReview->id;
                }
            }
        }
        CustomerReview::whereNotIn('id', $existingReviewIds)->get()->each(function ($review) {
            if ($review->image && Storage::disk('public')->exists('uploads/' . $review->image)) {
                Storage::disk('public')->delete('uploads/' . $review->image);
            }
            $review->delete();
        });

        // Personnel
        $existingPersonnelIds = [];
        if ($request->has('personnel')) {
            foreach ($request->personnel as $key => $person) {
                $personnel = is_numeric($key) ? Personnel::find($key) : new Personnel();
                if (!$personnel && is_numeric($key)) continue;

                $personnel->name = $person['name'] ?? null;
                $personnel->position = $person['position'] ?? null;
                if ($request->hasFile("personnel.{$key}.image")) {
                    if ($personnel->image && Storage::disk('public')->exists('uploads/' . $personnel->image)) {
                        Storage::disk('public')->delete('uploads/' . $personnel->image);
                    }
                    $fileName = 'personnel/' . time() . '_personnel_' . $key . '.' . $request->file("personnel.{$key}.image")->getClientOriginalExtension();
                    $request->file("personnel.{$key}.image")->storeAs('uploads/', $fileName, 'public');
                    $personnel->image = $fileName;
                } elseif (isset($person['remove_image']) && $personnel->image) {
                    Storage::disk('public')->delete('uploads/' . $personnel->image);
                    $personnel->image = null;
                }
                if ($personnel->name || $personnel->position || $personnel->image) {
                    $personnel->save();
                    $existingPersonnelIds[] = $personnel->id;
                }
            }
        }
        Personnel::whereNotIn('id', $existingPersonnelIds)->get()->each(function ($personnel) {
            if ($personnel->image && Storage::disk('public')->exists('uploads/' . $personnel->image)) {
                Storage::disk('public')->delete('uploads/' . $personnel->image);
            }
            $personnel->delete();
        });

        // Achievements
        $existingAchievementIds = [];
        if ($request->has('achievements')) {
            foreach ($request->achievements as $key => $achievement) {
                $achieve = is_numeric($key) ? Achievement::find($key) : new Achievement();
                if (!$achieve && is_numeric($key)) continue;

                $achieve->title = $achievement['title'] ?? null;
                $achieve->value = $achievement['value'] ?? null;
                if ($achieve->title || $achieve->value) {
                    $achieve->save();
                    $existingAchievementIds[] = $achieve->id;
                }
            }
        }
        Achievement::whereNotIn('id', $existingAchievementIds)->delete();

        // FAQs
        $existingFaqIds = [];
        if ($request->has('faqs')) {
            foreach ($request->faqs as $key => $faq) {
                $faqModel = is_numeric($key) ? Faq::find($key) : new Faq();
                if (!$faqModel && is_numeric($key)) continue;

                $faqModel->question = $faq['question'] ?? null;
                $faqModel->answer = $faq['answer'] ?? null;
                if ($faqModel->question || $faqModel->answer) {
                    $faqModel->save();
                    $existingFaqIds[] = $faqModel->id;
                }
            }
        }
        Faq::whereNotIn('id', $existingFaqIds)->delete();

        // Histories
        $existingHistoryIds = [];
        if ($request->has('histories')) {
            foreach ($request->histories as $key => $history) {
                $historyModel = is_numeric($key) ? History::find($key) : new History();
                if (!$historyModel && is_numeric($key)) continue;

                $historyModel->number = $history['number'] ?? null;
                $historyModel->title = $history['title'] ?? null;
                $historyModel->subtitle = $history['subtitle'] ?? null;
                if ($historyModel->number || $historyModel->title || $historyModel->subtitle) {
                    $historyModel->save();
                    $existingHistoryIds[] = $historyModel->id;
                }
            }
        }
        History::whereNotIn('id', $existingHistoryIds)->delete();

        // Stores
        $existingStoreIds = [];
        if ($request->has('stores')) {
            foreach ($request->stores as $key => $storeData) {
                $store = is_numeric($key) ? Store::find($key) : new Store();
                if (!$store && is_numeric($key)) continue;

                $store->name = $storeData['name'] ?? null;
                $store->phone = $storeData['phone'] ?? null;
                $store->address = $storeData['address'] ?? null;
                $store->postal_code = $storeData['postal_code'] ?? null;
                $store->email = $storeData['email'] ?? null;
                $store->location = $storeData['location'] ?? null;

                if ($request->hasFile("stores.{$key}.image")) {
                    if ($store->image && Storage::disk('public')->exists('uploads/' . $store->image)) {
                        Storage::disk('public')->delete('uploads/' . $store->image);
                    }
                    $fileName = 'stores/' . time() . '_store_' . $key . '.' . $request->file("stores.{$key}.image")->getClientOriginalExtension();
                    $request->file("stores.{$key}.image")->storeAs('uploads/', $fileName, 'public');
                    $store->image = $fileName;
                } elseif (isset($storeData['remove_image']) && $store->image) {
                    Storage::disk('public')->delete('uploads/' . $store->image);
                    $store->image = null;
                }
                if ($store->name || $store->image || $store->phone || $store->address || $store->postal_code || $store->email || $store->location) {
                    $store->save();
                    $existingStoreIds[] = $store->id;
                }
            }
        }
        Store::whereNotIn('id', $existingStoreIds)->get()->each(function ($store) {
            if ($store->image && Storage::disk('public')->exists('uploads/' . $store->image)) {
                Storage::disk('public')->delete('uploads/' . $store->image);
            }
            $store->delete();
        });

        return redirect()->back()->with('success', 'اطلاعات با موفقیت به‌روزرسانی شد.');
    }
}
