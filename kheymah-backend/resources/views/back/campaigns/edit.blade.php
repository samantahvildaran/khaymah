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
                                    <li class="breadcrumb-item active">ویرایش کمپین</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="content-body">
                <section class="card">
                    <div class="card-header">
                        <h4 class="card-title">ویرایش کمپین</h4>
                    </div>
                    <div id="main-card" class="card-content">
                        <div class="card-body">
                            <div class="col-12 col-md-10 offset-md-1">
                                <form class="form" id="campaign-edit-form" action="{{ route('admin.campaigns.update', $campaign->id) }}" method="POST">
                                    @csrf
                                    @method('PUT')
                                    <div class="form-body">
                                        <div class="row">
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>نام کمپین</label>
                                                    <input type="text" class="form-control" name="name" value="{{ old('name', $campaign->name) }}">
                                                    @error('name')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>امتیاز</label>
                                                    <input type="text" class="form-control" name="points" value="{{ old('points', $campaign->points) }}">
                                                    @error('points')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>نوع محاسبه</label>
                                                    <select class="form-control" name="calculation_type">
                                                        <option value="fixed" {{ old('calculation_type', $campaign->calculation_type) == 'fixed' ? 'selected' : '' }}>ثابت</option>
                                                        <option value="percentage" {{ old('calculation_type', $campaign->calculation_type) == 'percentage' ? 'selected' : '' }}>درصدی</option>
                                                    </select>
                                                    @error('calculation_type')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>مقدار</label>
                                                    <input type="number" step="0.01" class="form-control" name="value" value="{{ old('value', $campaign->value) }}">
                                                    @error('value')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>کد تخفیف</label>
                                                    <select class="form-control" name="discount_option" id="discount-option">
                                                        <option value="manual" {{ old('discount_option') == 'manual' ? 'selected' : '' }}>وارد کردن دستی</option>
                                                        <option value="auto" {{ old('discount_option') == 'auto' ? 'selected' : '' }}>تولید خودکار</option>
                                                    </select>
                                                    @error('discount_option')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12" id="manual-discount" style="display: {{ old('discount_option', 'manual') == 'manual' ? 'block' : 'none' }};">
                                                <div class="form-group">
                                                    <label>کد تخفیف دستی</label>
                                                    <input type="text" class="form-control" name="discount_code" value="{{ old('discount_code', $campaign->discount->code ?? '') }}">
                                                    @error('discount_code')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="col-12 text-right">
                                                <button type="submit" class="btn btn-primary mb-1 waves-effect waves-light">ویرایش کمپین</button>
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
@endsection

@include('back.partials.plugins', ['plugins' => ['jquery.validate']])

@push('scripts')
    <script src="{{ asset('back/assets/js/pages/campaigns/edit.js') }}"></script>
@endpush
