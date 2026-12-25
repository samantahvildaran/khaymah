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
                                    <li class="breadcrumb-item">مدیریت پروژه‌ها</li>
                                    <li class="breadcrumb-item active">ویرایش پروژه</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="content-body">
                <section id="description" class="card">
                    <div class="card-header">
                        <h4 class="card-title">ویرایش پروژه: {{ $project->name }}</h4>
                    </div>
                    <div id="main-card" class="card-content">
                        <div class="card-body">
                            <div class="col-12 col-md-10 offset-md-1">
                                <form class="form" id="project-update-form" action="{{ route('admin.projects.update', $project->id) }}" method="POST" enctype="multipart/form-data" data-redirect="{{ route('admin.projects.index') }}">
                                    @csrf
                                    @method('PUT')
                                    <div class="form-body">
                                        <div class="row">
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>نام پروژه</label>
                                                    <input type="text" class="form-control" name="name" value="{{ old('name', $project->name) }}" placeholder="مثال: پروژه طراحی داخلی">
                                                    @error('name')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>دسته‌بندی</label>
                                                    <select class="form-control" name="category_id" id="category_id">
                                                        <option value="">انتخاب کنید</option>
                                                        @foreach($categories as $category)
                                                            <option value="{{ $category->id }}" {{ old('category_id', $project->category_id) == $category->id ? 'selected' : '' }}>{{ $category->name }}</option>
                                                        @endforeach
                                                    </select>
                                                    @error('category_id')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>تاریخ شروع</label>
                                                    <input type="text" class="form-control" id="start_date_picker" autocomplete="off" value="{{ old('start_date', $project->start_date ? \Carbon\Carbon::parse($project->start_date)->format('Y/m/d') : '') }}">
                                                    <input type="hidden" name="start_date" id="start_date" value="{{ old('start_date', $project->start_date) }}">
                                                    @error('start_date')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>تاریخ پایان</label>
                                                    <input type="text" class="form-control" id="end_date_picker" autocomplete="off" value="{{ old('end_date', $project->end_date ? \Carbon\Carbon::parse($project->end_date)->format('Y/m/d') : '') }}">
                                                    <input type="hidden" name="end_date" id="end_date" value="{{ old('end_date', $project->end_date) }}">
                                                    @error('end_date')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-12">
                                                <div class="form-group">
                                                    <label>توضیحات</label>
                                                    <textarea class="form-control" name="description" rows="5" placeholder="توضیحات پروژه را وارد کنید">{{ old('description', $project->description) }}</textarea>
                                                    @error('description')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                            <div class="col-12">
                                                <div class="form-group">
                                                    <label>تصویر پروژه</label>
                                                    <div class="custom-file-upload card p-2">
                                                        <label class="btn btn-outline-primary btn-block mb-2" for="project-image">
                                                            <i class="feather icon-upload mr-1"></i> انتخاب تصویر جدید
                                                        </label>
                                                        <input type="file" id="project-image" name="image" accept="image/*" style="display: none;">
                                                        <p><small>بهترین اندازه <span class="text-danger">800x600 پیکسل</span> می‌باشد.</small></p>
                                                        <div class="image-preview row" id="image-preview">
                                                            @if($project->image)
                                                                <div class="preview-container col-md-3 col-sm-4 col-6">
                                                                    <img src="{{ asset( $project->image) }}" class="preview-image">
                                                                    <button type="button" class="remove-image" data-existing="true">×</button>
                                                                </div>
                                                            @endif
                                                        </div>
                                                    </div>
                                                    @error('image')
                                                    <span class="text-danger">{{ $message }}</span>
                                                    @enderror
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="col-12">
                                                <button type="submit" class="btn btn-primary mr-1 mb-1 waves-effect waves-light">به‌روزرسانی پروژه</button>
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

@include('back.partials.plugins', ['plugins' => ['jquery.validate', 'persian-datepicker', 'select2', 'toastr']])

@push('styles')
    <style>
        .custom-file-upload {
            border: 2px dashed #d9d9d9;
            border-radius: 8px;
            transition: border-color 0.3s;
        }
        .custom-file-upload:hover {
            border-color: #3498db;
        }
        .image-preview {
            margin-top: 15px;
        }
        .preview-container {
            position: relative;
            margin: 10px;
        }
        .preview-image {
            width: 120px;
            height: 120px;
            object-fit: cover;
            border-radius: 6px;
            border: 1px solid #ddd;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .remove-image {
            position: absolute;
            top: -12px;
            right: -12px;
            background: #e74c3c;
            color: white;
            border: none;
            border-radius: 50%;
            width: 26px;
            height: 26px;
            line-height: 26px;
            text-align: center;
            cursor: pointer;
            font-size: 16px;
        }
        .remove-image:hover {
            background: #c0392b;
        }
    </style>
@endpush

@push('scripts')
    <script src="{{ asset('back/assets/js/pages/projects/edit.js') }}"></script>
@endpush
