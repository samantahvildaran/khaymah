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
                                    <li class="breadcrumb-item active">لیست لندینگ ها</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="content-body">
                @if($landings->count())
                    <section class="card">
                        <div class="card-header">
                            <h4 class="card-title">لیست لندینگ ها</h4>
                        </div>
                        <div class="card-content" id="main-card">
                            <div class="card-body">
                                <div class="table-responsive">
                                    <table class="table table-striped mb-0">
                                        <thead>
                                        <tr>
                                            <th class="text-center">تصویر شاخص</th>
                                            <th>عنوان</th>
                                            <th>تعداد بازدید</th>
                                            <th>پروژه</th>
                                            <th class="text-center">وضعیت</th>
                                            <th class="text-center">نمایش</th>
                                            <th class="text-center">عملیات</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        @foreach ($landings as $landing)
                                            <tr id="landing-{{ $landing->id }}-tr"
                                                data-toggle="tooltip"
                                                data-placement="top"
                                                title="کپی لینک لندینگ"
                                                data-landing-link="{{ 'landings/'.$landing->slug }}"
                                                class="landing-row">
                                                <td class="text-center">
                                                    <img class="post-thumb" src="{{ $landing->image ? asset($landing->image) : asset('/empty.jpg') }}" alt="image">
                                                </td>
                                                <td>
                                                    <span class="d-inline-block">{{ $landing->title }}</span>
                                                    <a href="{{ Route::has('landings.show') ? route('landings.show', ['landing' => $landing->slug]) : '' }}" target="_blank">
                                                        <i class="feather icon-external-link"></i>
                                                    </a>
                                                </td>
                                                <td class="text-center">{{ $landing->view }}</td>
                                                <td class="text-center">{{ $landing->project->name ?? 'بدون پروژه' }}</td>
                                                <td class="text-center">
                                                    @if($landing->published)
                                                        <div class="badge badge-pill badge-success badge-md">منتشر شده</div>
                                                    @else
                                                        <div class="badge badge-pill badge-danger badge-md">پیش نویس</div>
                                                    @endif
                                                </td>
                                                <td class="text-center">
                                                    @if($landing->show_in_main)
                                                        <div class="badge badge-pill badge-success badge-md">در صفحه اصلی</div>
                                                    @else
                                                        <div class="badge badge-pill badge-danger badge-md">دیگر صفحه ها</div>
                                                    @endif
                                                </td>
                                                <td class="text-center">
                                                    <a href="{{ route('admin.landings.edit', ['landing' => $landing->slug]) }}" class="btn btn-success mr-1 waves-effect waves-light">ویرایش</a>
                                                    <button type="button"
                                                            data-landing="{{ $landing->slug }}"
                                                            data-action="{{ route('admin.landings.destroy', ['landing' => $landing->slug]) }}"
                                                            data-id="{{ $landing->id }}"
                                                            class="btn btn-danger mr-1 waves-effect waves-light btn-delete"
                                                            data-toggle="modal"
                                                            data-target="#delete-modal">حذف</button>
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
                            <h4 class="card-title">لیست لندینگ ها</h4>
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
                {{ $landings->links() }}
            </div>
        </div>
    </div>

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
                    با حذف لندینگ دیگر قادر به بازیابی آن نخواهید بود
                </div>
                <div class="modal-footer">
                    <form action="#" id="landing-delete-form">
                        @csrf
                        @method('DELETE')
                        <button type="button" class="btn btn-success waves-effect waves-light" data-dismiss="modal">خیر</button>
                        <button type="submit" class="btn btn-danger waves-effect waves-light">بله حذف شود</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
@endsection

@include('back.partials.plugins', ['plugins' => ['tooltip']])

@push('scripts')
    <script src="{{ asset('back/assets/js/pages/landings/index.js') }}"></script>
@endpush
