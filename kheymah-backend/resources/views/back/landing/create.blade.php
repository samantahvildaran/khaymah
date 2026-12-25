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
                                    <li class="breadcrumb-item">مدیریت لندینگ</li>
                                    <li class="breadcrumb-item active">ایجاد لندینگ</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="content-body">
                <section id="description" class="card">
                    <div class="card-header">
                        <h4 class="card-title">ایجاد لندینگ جدید</h4>
                    </div>
                    <div id="main-card" class="card-content">
                        <div class="card-body">
                            <div class="col-12 col-md-10 offset-md-1">
                                <form class="form" id="landing-create-form"
                                      action="{{ route('admin.landings.store') }}"
                                      data-redirect="{{ route('admin.landings.index') }}"
                                      data-generate-slug="{{ route('admin.landings.generate-slug') }}"
                                      method="post"
                                      enctype="multipart/form-data">
                                    @csrf
                                    <div class="form-body">
                                        <div class="row">
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>عنوان</label>
                                                    <input type="text" class="form-control" name="title" required>
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>دسته بندی پروژه</label>
                                                    <select class="form-control" name="project_category_id" required>
                                                        @foreach ($project_categories as $project_category)
                                                            <option value="{{ $project_category->id }}">{{ $project_category->name }}</option>
                                                        @endforeach
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>شماره تماس</label>
                                                    <input type="text" class="form-control" name="phone_number">
                                                </div>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <div class="form-group">
                                                    <label>URL</label>
                                                    <input id="slug" type="text" class="form-control" name="slug" required>
                                                    <p>
                                                        <small>
                                                            <a id="generate-landing-slug" href="#">ایجاد خودکار</a>
                                                            <span id="slug-spinner" class="spinner-grow spinner-grow-sm text-success" role="status" style="display: none;">
                                                                <span class="sr-only">Loading...</span>
                                                            </span>
                                                        </small>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="col-12">
                                                <div class="form-group">
                                                    <label>توضیحات کوتاه</label>
                                                    <textarea class="form-control" name="short_description" rows="3"></textarea>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="col-12">
                                                <div class="form-group">
                                                    <label>محتوا</label>
                                                    <textarea id="content" class="form-control" rows="5" name="content"></textarea>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="col-md-6 col-12">
                                                <fieldset class="form-group">
                                                    <label>تصویر شاخص</label>
                                                    <div class="custom-file">
                                                        <input id="image" type="file" accept="image/*" name="image" class="custom-file-input">
                                                        <label class="custom-file-label" for="image"></label>
                                                        <p><small>بهترین اندازه <span class="text-danger">{{ config('front.imageSizes.landingImage') }}</span> پیکسل میباشد.</small></p>
                                                    </div>
                                                </fieldset>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <fieldset class="form-group">
                                                    <label>ویدئو</label>
                                                    <div class="custom-file">
                                                        <input id="video" type="file" accept="video/*" name="video" class="custom-file-input">
                                                        <label class="custom-file-label" for="video"></label>
                                                    </div>
                                                </fieldset>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="col-12">
                                                <div class="form-group">
                                                    <label>ویژگی‌ها</label>
                                                    <div id="attributes-container">
                                                        <div class="attribute-row row mb-2">
                                                            <div class="col-md-5">
                                                                <input type="text" class="form-control" name="attributes[0][name]" placeholder="نام ویژگی">
                                                            </div>
                                                            <div class="col-md-5">
                                                                <input type="text" class="form-control" name="attributes[0][value]" placeholder="مقدار ویژگی">
                                                            </div>
                                                            <div class="col-md-2">
                                                                <button type="button" class="btn btn-danger btn-remove-attribute waves-effect waves-light"><i class="feather icon-trash"></i></button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <button type="button" id="add-attribute" class="btn btn-primary mt-1 waves-effect waves-light">افزودن ویژگی</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row mb-2 pb-2 pt-2">
                                            <div class="col-md-6 col-12">
                                                <fieldset class="checkbox">
                                                    <div class="vs-checkbox-con vs-checkbox-primary">
                                                        <input type="checkbox" name="published" value="1" checked>
                                                        <span class="vs-checkbox">
                                                            <span class="vs-checkbox--check">
                                                                <i class="vs-icon feather icon-check"></i>
                                                            </span>
                                                        </span>
                                                        <span>انتشار لندینگ؟</span>
                                                    </div>
                                                </fieldset>
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <fieldset class="checkbox">
                                                    <div class="vs-checkbox-con vs-checkbox-primary">
                                                        <input type="checkbox" name="show_in_main" value="1">
                                                        <span class="vs-checkbox">
                                                            <span class="vs-checkbox--check">
                                                                <i class="vs-icon feather icon-check"></i>
                                                            </span>
                                                        </span>
                                                        <span>نمایش در صفحه اصلی؟</span>
                                                    </div>
                                                </fieldset>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="col-12">
                                                <button type="submit" class="btn btn-primary mr-1 mb-1 waves-effect waves-light">ایجاد لندینگ</button>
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

@include('back.partials.plugins', ['plugins' => ['ckeditor', 'jquery-ui', 'persian-datepicker', 'jquery.validate']])

@push('scripts')
    <script src="{{ asset('back/assets/js/pages/landings/create.js') }}"></script>
@endpush
