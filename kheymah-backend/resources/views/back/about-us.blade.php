@extends('back.layouts.master')

@section('content')
    <div class="app-content content">
        <div class="content-overlay"></div>
        <div class="header-navbar-shadow"></div>
        <div class="content-wrapper">
            <div class="content-header row">
                <div class="content-header-left col-md-9 col-12 mb-2">
                    <div class="row breadcrumbs-top">
                        <div class="col-12">
                            <div class="breadcrumb-wrapper col-12">
                                <ol class="breadcrumb no-border">
                                    <li class="breadcrumb-item">مدیریت</li>
                                    <li class="breadcrumb-item active">درباره ما</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="content-body">
                <section class="card">
                    <div class="card-header">
                        <h4 class="card-title">مدیریت درباره ما</h4>
                    </div>
                    <div id="main-card" class="card-content">
                        <div class="card-body">
                            <div class="col-12 col-md-10 offset-md-1">
                                <form class="form" id="about-us-form" action="{{ route('admin.about-us.update') }}"
                                      method="POST" enctype="multipart/form-data">
                                    @csrf
                                    @method('PUT')
                                    <div class="form-body">
                                        <!-- About Us -->
                                        <h5 class="mb-3">درباره ما</h5>
                                        <div class="row mb-4">
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">متن کوتاه</label>
                                                    <textarea class="form-control" name="short_description"
                                                              rows="3">{{ $about->short_description }}</textarea>
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">متن کامل</label>
                                                    <textarea class="form-control" name="full_description"
                                                              rows="3">{{ $about->full_description }}</textarea>
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">شعار برند</label>
                                                    <input type="text" class="form-control" name="slogan"
                                                           value="{{ $about->slogan }}">
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">عکس وسط صفحه</label>
                                                    <input type="file" class="form-control" name="middle_image"
                                                           accept="image/*">
                                                    @if($about->middle_image)
                                                        <div class="image-preview mt-2">
                                                            <img src="{{ asset('uploads/' . $about->middle_image) }}"
                                                                 alt="عکس">
                                                            <button type="button" class="remove-image-btn"
                                                                    data-checkbox="remove_middle_image">×</button>
                                                            <input type="checkbox" name="remove_middle_image" value="1"
                                                                   class="d-none" id="remove_middle_image">
                                                        </div>
                                                    @endif
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">تیزر ویدیو (MP4)</label>
                                                    <input type="file" class="form-control" name="teaser_video"
                                                           accept="video/mp4">
                                                    @if($about->teaser_video)
                                                        <div class="video-preview mt-2">
                                                            <video width="100%" height="100%" controls>
                                                                <source src="{{ asset('uploads/' . $about->teaser_video) }}"
                                                                        type="video/mp4">
                                                                مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
                                                            </video>
                                                            <button type="button" class="remove-image-btn"
                                                                    data-checkbox="remove_teaser_video">×</button>
                                                            <input type="checkbox" name="remove_teaser_video" value="1"
                                                                   class="d-none" id="remove_teaser_video">
                                                        </div>
                                                    @endif
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">عکس کاور تیزر</label>
                                                    <input type="file" class="form-control" name="cover_video"
                                                           accept="image/*">
                                                    @if($about->cover_video)
                                                        <div class="image-preview mt-2">
                                                            <img src="{{ asset('uploads/' . $about->cover_video) }}"
                                                                 alt="عکس">
                                                            <button type="button" class="remove-image-btn"
                                                                    data-checkbox="remove_cover_video">×</button>
                                                            <input type="checkbox" name="remove_cover_video" value="1"
                                                                   class="d-none" id="remove_cover_video">
                                                        </div>
                                                    @endif
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Contact Info -->
                                        <h5 class="mb-3">اطلاعات تماس</h5>
                                        <div class="row mb-4">
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">نام</label>
                                                    <input type="text" class="form-control" name="name"
                                                           value="{{ $contact->name ?? null }}">
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">شماره واحد فروش</label>
                                                    <input type="text" class="form-control" name="sales_phone"
                                                           value="{{ $contact->sales_phone ?? null }}">
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">شماره پشتیبانی</label>
                                                    <input type="text" class="form-control" name="support_phone"
                                                           value="{{ $contact->support_phone ?? null }}">
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">شماره دفتر</label>
                                                    <input type="text" class="form-control" name="office_phone"
                                                           value="{{ $contact->office_phone ?? null }}">
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">شماره همراه</label>
                                                    <input type="text" class="form-control" name="mobile_phone"
                                                           value="{{ $contact->mobile_phone ?? null }}">
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">آدرس اصلی</label>
                                                    <input type="text" class="form-control" name="main_address"
                                                           value="{{ $contact->main_address ?? null }}">
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">آدرس فرعی</label>
                                                    <input type="text" class="form-control" name="secondary_address"
                                                           value="{{ $contact->secondary_address ?? null }}">
                                                </div>
                                            </div>
                                            <div class="col-md-4 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">عکس اول</label>
                                                    <input type="file" class="form-control" name="image1"
                                                           accept="image/*">
                                                    @if(!empty($contact->image1))
                                                        <div class="image-preview mt-2">
                                                            <img src="{{ asset('uploads/' . $contact->image1) }}"
                                                                 alt="عکس اول">
                                                            <button type="button" class="remove-image-btn"
                                                                    data-checkbox="remove_image1">×</button>
                                                            <input type="checkbox" name="remove_image1" value="1"
                                                                   class="d-none" id="remove_image1">
                                                        </div>
                                                    @endif
                                                </div>
                                            </div>
                                            <div class="col-md-4 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">عکس دوم</label>
                                                    <input type="file" class="form-control" name="image2"
                                                           accept="image/*">
                                                    @if(!empty($contact->image2))
                                                        <div class="image-preview mt-2">
                                                            <img src="{{ asset('uploads/' . $contact->image2) }}"
                                                                 alt="عکس دوم">
                                                            <button type="button" class="remove-image-btn"
                                                                    data-checkbox="remove_image2">×</button>
                                                            <input type="checkbox" name="remove_image2" value="1"
                                                                   class="d-none" id="remove_image2">
                                                        </div>
                                                    @endif
                                                </div>
                                            </div>
                                            <div class="col-md-4 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">عکس سوم</label>
                                                    <input type="file" class="form-control" name="image3"
                                                           accept="image/*">
                                                    @if(!empty($contact->image3))
                                                        <div class="image-preview mt-2">
                                                            <img src="{{ asset('uploads/' . $contact->image3) }}"
                                                                 alt="عکس سوم">
                                                            <button type="button" class="remove-image-btn"
                                                                    data-checkbox="remove_image3">×</button>
                                                            <input type="checkbox" name="remove_image3" value="1"
                                                                   class="d-none" id="remove_image3">
                                                        </div>
                                                    @endif
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12 mb-3">
                                                <div class="form-group">
                                                    <label class="mb-1">شبکه‌های اجتماعی</label>
                                                    <div id="social-media-container">
                                                        @if(!empty($contact->social_media))
                                                        @foreach (json_decode($contact->social_media, true) ?? [] as $key => $value)
                                                            <div class="input-group mb-2 social-media-row d-flex align-items-center">
                                                                <input type="text" class="form-control"
                                                                       name="social_media_keys[]"
                                                                       value="{{ $key }}" placeholder="نام شبکه">
                                                                <input type="text" class="form-control ml-2"
                                                                       name="social_media_values[]"
                                                                       value="{{ $value }}" placeholder="لینک">
                                                                <button type="button"
                                                                        class="btn btn-danger ml-2 remove-social">حذف</button>
                                                            </div>
                                                        @endforeach
                                                        @endif
                                                    </div>
                                                    <button type="button" class="btn btn-outline-primary mt-2"
                                                            id="add-social">افزودن شبکه اجتماعی</button>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Customer Reviews -->
                                        <h5 class="mb-3">نظرات مشتریان</h5>
                                        <div id="customer-reviews-container" class="mb-4">
                                            @foreach ($customer_reviews as $review)
                                                <div class="row customer-review-row mb-3 align-items-center">
                                                    <div class="col-md-3">
                                                        <input type="text" class="form-control" name="customer_reviews[{{ $review->id }}][name]" value="{{ $review->name }}" placeholder="نام">
                                                    </div>
                                                    <div class="col-md-3">
                                                        <textarea class="form-control" name="customer_reviews[{{ $review->id }}][short_description]" rows="3" placeholder="توضیح کوتاه">{{ $review->short_description }}</textarea>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <textarea class="form-control" name="customer_reviews[{{ $review->id }}][description]" rows="3" placeholder="توضیح کامل">{{ $review->description }}</textarea>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <input type="file" class="form-control" name="customer_reviews[{{ $review->id }}][image]" accept="image/*">
                                                        @if($review->image)
                                                            <div class="image-preview mt-2">
                                                                <img src="{{ asset('uploads/' . $review->image) }}" alt="عکس">
                                                                <button type="button" class="remove-image-btn" data-checkbox="remove_review_{{ $review->id }}">×</button>
                                                                <input type="checkbox" name="customer_reviews[{{ $review->id }}][remove_image]" value="1" class="d-none" id="remove_review_{{ $review->id }}">
                                                            </div>
                                                        @endif
                                                    </div>
                                                    <div class="col-md-2 mt-3">
                                                        <button type="button" class="btn btn-danger remove-customer-review">حذف</button>
                                                    </div>
                                                </div>
                                            @endforeach
                                        </div>
                                        <button type="button" class="btn btn-outline-primary mb-4" id="add-customer-review">
                                            افزودن نظر مشتری
                                        </button>

                                        <!-- Certificates -->
                                        <h5 class="mb-3">گواهینامه‌ها</h5>
                                        <div id="certificates-container" class="mb-4">
                                            @foreach ($certificates as $cert)
                                                <div class="row certificate-row mb-3 align-items-center">
                                                    <div class="col-md-4">
                                                        <input type="text" class="form-control"
                                                               name="certificates[{{ $cert->id }}][title]"
                                                               value="{{ $cert->title }}" placeholder="عنوان">
                                                    </div>
                                                    <div class="col-md-4">
                                                        <input type="file" class="form-control"
                                                               name="certificates[{{ $cert->id }}][image]"
                                                               accept="image/*">
                                                        @if($cert->image)
                                                            <div class="image-preview mt-2">
                                                                <img src="{{ asset('uploads/' . $cert->image)}}"
                                                                     alt="عکس">
                                                                <button type="button" class="remove-image-btn"
                                                                        data-checkbox="remove_cert_{{ $cert->id }}">×</button>
                                                                <input type="checkbox"
                                                                       name="certificates[{{ $cert->id }}][remove_image]"
                                                                       value="1" class="d-none"
                                                                       id="remove_cert_{{ $cert->id }}">
                                                            </div>
                                                        @endif
                                                    </div>
                                                    <div class="col-md-2">
                                                        <button type="button"
                                                                class="btn btn-danger remove-certificate">حذف</button>
                                                    </div>
                                                </div>
                                            @endforeach
                                        </div>
                                        <button type="button" class="btn btn-outline-primary mb-4" id="add-certificate">
                                            افزودن گواهینامه
                                        </button>

                                        <!-- Clients -->
                                        <h5 class="mb-3">لوگوی مشتریان</h5>
                                        <div id="clients-container" class="mb-4">
                                            @foreach ($clients as $client)
                                                <div class="row client-row mb-3 align-items-center">
                                                    <div class="col-md-6">
                                                        <input type="file" class="form-control"
                                                               name="clients[{{ $client->id }}][logo]"
                                                               accept="image/*">
                                                        @if($client->logo)
                                                            <div class="image-preview mt-2">
                                                                <img src="{{ asset('uploads/' . $client->logo) }}"
                                                                     alt="لوگو">
                                                                <button type="button" class="remove-image-btn"
                                                                        data-checkbox="remove_client_{{ $client->id }}">×</button>
                                                                <input type="checkbox"
                                                                       name="clients[{{ $client->id }}][remove_logo]"
                                                                       value="1" class="d-none"
                                                                       id="remove_client_{{ $client->id }}">
                                                            </div>
                                                        @endif
                                                    </div>
                                                    <div class="col-md-2">
                                                        <button type="button" class="btn btn-danger remove-client">حذف</button>
                                                    </div>
                                                </div>
                                            @endforeach
                                        </div>
                                        <button type="button" class="btn btn-outline-primary mb-4" id="add-client">
                                            افزودن مشتری
                                        </button>

                                        <!-- Personnel -->
                                        <h5 class="mb-3">پرسنل</h5>
                                        <div id="personnel-container" class="mb-4">
                                            @foreach ($personnel as $person)
                                                <div class="row personnel-row mb-3 align-items-center">
                                                    <div class="col-md-3">
                                                        <input type="text" class="form-control"
                                                               name="personnel[{{ $person->id }}][name]"
                                                               value="{{ $person->name }}" placeholder="نام">
                                                    </div>
                                                    <div class="col-md-3">
                                                        <input type="text" class="form-control"
                                                               name="personnel[{{ $person->id }}][position]"
                                                               value="{{ $person->position }}" placeholder="سمت">
                                                    </div>
                                                    <div class="col-md-3">
                                                        <input type="file" class="form-control"
                                                               name="personnel[{{ $person->id }}][image]"
                                                               accept="image/*">
                                                        @if($person->image)
                                                            <div class="image-preview mt-2">
                                                                <img src="{{ asset('uploads/' . $person->image) }}"
                                                                     alt="عکس">
                                                                <button type="button" class="remove-image-btn"
                                                                        data-checkbox="remove_person_{{ $person->id }}">×</button>
                                                                <input type="checkbox"
                                                                       name="personnel[{{ $person->id }}][remove_image]"
                                                                       value="1" class="d-none"
                                                                       id="remove_person_{{ $person->id }}">
                                                            </div>
                                                        @endif
                                                    </div>
                                                    <div class="col-md-2">
                                                        <button type="button"
                                                                class="btn btn-danger remove-personnel">حذف</button>
                                                    </div>
                                                </div>
                                            @endforeach
                                        </div>
                                        <button type="button" class="btn btn-outline-primary mb-4" id="add-personnel">
                                            افزودن پرسنل
                                        </button>

                                        <!-- Stores -->
                                        <h5 class="mb-3">آدرس فروشگاه‌ها</h5>
                                        <div id="stores-container" class="mb-4">
                                            @foreach ($stores as $store)
                                                <div class="row store-row mb-3 align-items-center">
                                                    <div class="col-md-3">
                                                        <input type="text" class="form-control"
                                                               name="stores[{{ $store->id }}][name]"
                                                               value="{{ $store->name }}" placeholder="نام فروشگاه">
                                                    </div>
                                                    <div class="col-md-3">
                                                        <input type="file" class="form-control"
                                                               name="stores[{{ $store->id }}][image]"
                                                               accept="image/*">
                                                        @if($store->image)
                                                            <div class="image-preview mt-2">
                                                                <img src="{{ asset('uploads/' . $store->image) }}"
                                                                     alt="عکس">
                                                                <button type="button" class="remove-image-btn"
                                                                        data-checkbox="remove_store_{{ $store->id }}">×</button>
                                                                <input type="checkbox"
                                                                       name="stores[{{ $store->id }}][remove_image]"
                                                                       value="1" class="d-none"
                                                                       id="remove_store_{{ $store->id }}">
                                                            </div>
                                                        @endif
                                                    </div>
                                                    <div class="col-md-3">
                                                        <input type="text" class="form-control"
                                                               name="stores[{{ $store->id }}][phone]"
                                                               value="{{ $store->phone }}" placeholder="شماره تماس">
                                                    </div>
                                                    <div class="col-md-3">
                                                        <input type="text" class="form-control"
                                                               name="stores[{{ $store->id }}][address]"
                                                               value="{{ $store->address }}" placeholder="آدرس">
                                                    </div>
                                                    <div class="col-md-3 mt-3">
                                                        <input type="text" class="form-control"
                                                               name="stores[{{ $store->id }}][postal_code]"
                                                               value="{{ $store->postal_code }}" placeholder="کدپستی">
                                                    </div>
                                                    <div class="col-md-3 mt-3">
                                                        <input type="email" class="form-control"
                                                               name="stores[{{ $store->id }}][email]"
                                                               value="{{ $store->email }}" placeholder="ایمیل">
                                                    </div>
                                                    <div class="col-md-3 mt-3">
                                                        <input type="text" class="form-control"
                                                               name="stores[{{ $store->id }}][location]"
                                                               value="{{ $store->location }}" placeholder="لینک لوکیشن">
                                                    </div>
                                                    <div class="col-md-2 mt-3">
                                                        <button type="button" class="btn btn-danger remove-store">حذف</button>
                                                    </div>
                                                </div>
                                            @endforeach
                                        </div>
                                        <button type="button" class="btn btn-outline-primary mb-4" id="add-store">
                                            افزودن فروشگاه
                                        </button>

                                        <!-- FAQs -->
                                        <h5 class="mb-3">سوالات متداول</h5>
                                        <div id="faqs-container" class="mb-4">
                                            @foreach ($faqs as $faq)
                                                <div class="row faq-row mb-3 align-items-center">
                                                    <div class="col-md-4">
                                                        <input type="text" class="form-control"
                                                               name="faqs[{{ $faq->id }}][question]"
                                                               value="{{ $faq->question }}" placeholder="سوال">
                                                    </div>
                                                    <div class="col-md-4">
                                                        <input type="text" class="form-control"
                                                               name="faqs[{{ $faq->id }}][answer]"
                                                               value="{{ $faq->answer }}" placeholder="جواب">
                                                    </div>
                                                    <div class="col-md-2">
                                                        <button type="button" class="btn btn-danger remove-faq">حذف</button>
                                                    </div>
                                                </div>
                                            @endforeach
                                        </div>
                                        <button type="button" class="btn btn-outline-primary mb-4" id="add-faq">
                                            افزودن سوال متداول
                                        </button>

                                        <!-- Achievements -->
                                        <h5 class="mb-3">دستاوردها</h5>
                                        <div id="achievements-container" class="mb-4">
                                            @foreach ($achievements as $achievement)
                                                <div class="row achievement-row mb-3 align-items-center">
                                                    <div class="col-md-4">
                                                        <input type="text" class="form-control"
                                                               name="achievements[{{ $achievement->id }}][title]"
                                                               value="{{ $achievement->title }}" placeholder="عنوان">
                                                    </div>
                                                    <div class="col-md-4">
                                                        <input type="text" class="form-control"
                                                               name="achievements[{{ $achievement->id }}][value]"
                                                               value="{{ $achievement->value }}" placeholder="مقدار">
                                                    </div>
                                                    <div class="col-md-2">
                                                        <button type="button"
                                                                class="btn btn-danger remove-achievement">حذف</button>
                                                    </div>
                                                </div>
                                            @endforeach
                                        </div>
                                        <button type="button" class="btn btn-outline-primary mb-4" id="add-achievement">
                                            افزودن دستاورد
                                        </button>

                                        <!-- Histories -->
                                        <h5 class="mb-3">سابقه‌ها</h5>
                                        <div id="histories-container" class="mb-4">
                                            @foreach ($histories as $history)
                                                <div class="row history-row mb-3 align-items-center">
                                                    <div class="col-md-3">
                                                        <input type="number" class="form-control"
                                                               name="histories[{{ $history->id }}][number]"
                                                               value="{{ $history->number }}" placeholder="عدد">
                                                    </div>
                                                    <div class="col-md-3">
                                                        <input type="text" class="form-control"
                                                               name="histories[{{ $history->id }}][title]"
                                                               value="{{ $history->title }}" placeholder="عنوان">
                                                    </div>
                                                    <div class="col-md-3">
                                                        <input type="text" class="form-control"
                                                               name="histories[{{ $history->id }}][subtitle]"
                                                               value="{{ $history->subtitle }}" placeholder="زیرعنوان">
                                                    </div>
                                                    <div class="col-md-2">
                                                        <button type="button"
                                                                class="btn btn-danger remove-history">حذف</button>
                                                    </div>
                                                </div>
                                            @endforeach
                                        </div>
                                        <button type="button" class="btn btn-outline-primary mb-4" id="add-history">
                                            افزودن سابقه
                                        </button>

                                        <div class="row mt-3">
                                            <div class="col-12 text-right">
                                                <button type="submit"
                                                        class="btn btn-primary waves-effect waves-light px-4 py-2">
                                                    به‌روزرسانی
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>

    <style>
        .form-group label {
            font-weight: 500;
        }

        .form-control {
            border-radius: 8px;
            padding: 10px;
        }

        .btn-outline-primary {
            border-radius: 8px;
            padding: 8px 20px;
        }

        .btn-danger {
            border-radius: 8px;
            padding: 8px 15px;
            background-color: #dc3545;
            border: none;
        }

        .btn-danger:hover {
            background-color: #c82333;
        }

        .row.mb-3 {
            background-color: #f9f9f9;
            padding: 15px;
            border-radius: 10px;
            align-items: flex-start;
        }

        h5 {
            color: #333;
            border-bottom: 2px solid #007bff;
            padding-bottom: 5px;
            margin-bottom: 20px;
        }

        .image-preview {
            position: relative;
            width: 120px;
            height: 120px;
            margin-top: 10px;
            display: inline-block;
        }

        .video-preview {
            position: relative;
            width: 500px;
            height: 300px;
            margin-top: 10px;
            display: inline-block;
        }

        .image-preview img,
        .video-preview video {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 5px;
            border: 1px solid #ddd;
        }

        .remove-image-btn {
            position: absolute;
            top: -10px;
            right: -10px;
            width: 25px;
            height: 25px;
            background-color: #dc3545;
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 16px;
            line-height: 25px;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .remove-image-btn:hover {
            background-color: #c82333;
        }
    </style>
@endsection

@include('back.partials.plugins', ['plugins' => ['ckeditor', 'jquery-tagsinput', 'jquery-ui', 'persian-datepicker', 'jquery.validate']])

@push('scripts')
    <script>
        window.appData = {
            certificateIndex: @json($certificates->count()),
            clientIndex: @json($clients->count()),
            personnelIndex: @json($personnel->count()),
            storeIndex: @json($stores->count()),
            achievementIndex: @json($achievements->count()),
            historyIndex: @json($histories->count()),
            customerReviewIndex: @json($customer_reviews->count())
        };
    </script>
    <script src="{{ asset('back/assets/js/pages/about-us.js') }}"></script>
@endpush
