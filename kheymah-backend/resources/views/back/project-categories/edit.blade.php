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
                                    <li class="breadcrumb-item">مدیریت دسته‌بندی‌ها</li>
                                    <li class="breadcrumb-item active">ویرایش دسته‌بندی</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="content-body">
                <section id="description" class="card">
                    <div class="card-header">
                        <h4 class="card-title">ویرایش دسته‌بندی: {{ $category->name }}</h4>
                    </div>
                    <div id="main-card" class="card-content">
                        <div class="card-body">
                            <div class="col-12 col-md-10 offset-md-1">
                                <form class="form" id="category-update-form" action="{{ route('admin.project-categories.update', $category->id) }}" method="POST" data-redirect="{{ route('admin.project-categories.index') }}">
                                    @csrf
                                    @method('PUT')
                                    <div class="form-body">
                                        <div class="row">
                                            <div class="col-12">
                                                <div class="form-group">
                                                    <label>نام دسته‌بندی</label>
                                                    <input type="text" class="form-control" name="name" value="{{ old('name', $category->name) }}" placeholder="مثال: طراحی داخلی">
                                                    @error('name')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-12">
                                                <div class="form-group">
                                                    <label>توضیحات</label>
                                                    <textarea class="form-control" name="description" rows="5" placeholder="توضیحات دسته‌بندی را وارد کنید">{{ old('description', $category->description) }}</textarea>
                                                    @error('description')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="col-12">
                                                <button type="submit" class="btn btn-primary mr-1 mb-1 waves-effect waves-light">به‌روزرسانی دسته‌بندی</button>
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

@include('back.partials.plugins', ['plugins' => ['jquery.validate', 'toastr']])

@push('styles')
    <style>
        .form-group .text-danger {
            font-size: 0.85rem;
            margin-top: 0.25rem;
        }
        .form-control.border-danger {
            border-color: #e74c3c !important;
        }
    </style>
@endpush

@push('scripts')
    <script src="{{ asset('back/assets/js/pages/project-categories/update.js') }}"></script>
@endpush
