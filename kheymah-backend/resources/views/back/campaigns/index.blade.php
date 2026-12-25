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
                                    <li class="breadcrumb-item">مدیریت کمپین‌ها</li>
                                    <li class="breadcrumb-item active">لیست کمپین‌ها</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="content-body">
                @if($campaigns->count())
                    <section class="card">
                        <div class="card-header d-flex justify-content-between align-items-center">
                            <h4 class="card-title">لیست کمپین‌ها</h4>
                            <!-- دکمه ارسال SMS بالای ستون عملیات -->
                            <button type="button" data-action="{{ route('admin.campaigns.send-sms') }}" class="btn btn-primary waves-effect waves-light btn-send-sms-all">
                                <i class="feather icon-message-square mr-1"></i> ارسال SMS به همه
                            </button>
                        </div>
                        <div class="card-content" id="main-card">
                            <div class="card-body">
                                <!-- پیام بالای جدول -->
                                @if(empty(\App\Models\LoyaltyPoint::query()->first()))
                                    <div class="alert alert-info mb-2">
                                        برای فعال کردن کمپین‌ها، لطفاً فرمول ایجاد کنید.
                                    </div>
                                @endif
                                <div class="table-responsive">
                                    <table class="table table-striped mb-0">
                                        <thead>
                                        <tr>
                                            <th>نام کمپین</th>
                                            <th>امتیاز مورد نیاز</th>
                                            <th>نوع محاسبه</th>
                                            <th>مقدار</th>
                                            <th>عنوان تخفیف</th>
                                            <th>کد تخفیف</th>
                                            <th class="text-center">عملیات</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        @foreach ($campaigns as $campaign)
                                            <tr id="campaign-{{ $campaign->id }}-tr">
                                                <td>{{ $campaign->name }}</td>
                                                <td>{{ $campaign->points ?? '-' }}</td>
                                                <td>{{ $campaign->calculation_type == 'fixed' ? 'ثابت' : 'درصدی' }}</td>
                                                <td>
                                                    @if($campaign->calculation_type == 'fixed')
                                                        {{ number_format(round($campaign->value)) }}
                                                    @else
                                                        {{ round($campaign->value) }}
                                                    @endif
                                                </td>
                                                <td>{{ $campaign->discount->title ?? '-' }}</td>
                                                <td>{{ $campaign->discount->code ?? '-' }}</td>
                                                <td class="text-center">
                                                    <a href="{{ route('admin.campaigns.edit', $campaign->id) }}" class="btn btn-success mr-1 waves-effect waves-light">ویرایش</a>
                                                    <button type="button" data-id="{{ $campaign->id }}" data-action="{{ route('admin.campaigns.destroy', $campaign->id) }}" class="btn btn-danger mr-1 waves-effect waves-light btn-delete" data-toggle="modal" data-target="#delete-modal">حذف</button>
                                                </td>
                                            </tr>
                                        @endforeach
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </section>
                @else
                    <section class="card">
                        <div class="card-header">
                            <h4 class="card-title">لیست کمپین‌ها</h4>
                        </div>
                        <div class="card-content">
                            <div class="card-body">
                                <div class="card-text">
                                    <p>چیزی برای نمایش وجود ندارد!</p>
                                </div>
                            </div>
                        </div>
                    </section>
                @endif
                {{ $campaigns->links() }}

                <div class="modal fade text-left" id="delete-modal" tabindex="-1" role="dialog" aria-labelledby="myModalLabel19" style="display: none;" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-sm" role="document">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h4 class="modal-title" id="myModalLabel19">آیا مطمئن هستید؟</h4>
                                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                    <span aria-hidden="true">×</span>
                                </button>
                            </div>
                            <div class="modal-body">
                                با حذف کمپین دیگر قادر به بازیابی آن نخواهید بود
                            </div>
                            <div class="modal-footer">
                                <form action="#" id="campaign-delete-form">
                                    @csrf
                                    @method('delete')
                                    <button type="button" class="btn btn-success waves-effect waves-light" data-dismiss="modal">خیر</button>
                                    <button type="submit" class="btn btn-danger waves-effect waves-light">بله حذف شود</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
@endsection

@include('back.partials.plugins', ['plugins' => ['jquery.validate', 'toastr']])
@push('scripts')
    <script src="{{ asset('back/assets/js/pages/campaigns/index.js') }}"></script>
@endpush
