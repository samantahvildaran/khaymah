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
                                    <li class="breadcrumb-item active">لیست پروژه‌ها</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="content-body">
                @if($projects->count())
                    <section class="card">
                        <div class="card-header d-flex justify-content-between align-items-center">
                            <h4 class="card-title">لیست پروژه‌ها</h4>
                            <a href="{{ route('admin.projects.create') }}" class="btn btn-primary waves-effect waves-light">
                                <i class="feather icon-plus mr-1"></i> افزودن پروژه جدید
                            </a>
                        </div>
                        <div class="card-content" id="main-card">
                            <div class="card-body">
                                <div class="table-responsive">
                                    <table class="table table-striped mb-0">
                                        <thead>
                                        <tr>
                                            <th>نام پروژه</th>
                                            <th>دسته‌بندی</th>
                                            <th>تاریخ شروع</th>
                                            <th>تاریخ پایان</th>
                                            <th>تصویر</th>
                                            <th class="text-center">عملیات</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        @foreach ($projects as $project)
                                            <tr id="project-{{ $project->id }}-tr">
                                                <td>{{ $project->name }}</td>
                                                <td>{{ $project->category->name ?? '-' }}</td>
                                                <td>{{ $project->start_date ? \Carbon\Carbon::parse($project->start_date)->format('Y/m/d') : '-' }}</td>
                                                <td>{{ $project->end_date ? \Carbon\Carbon::parse($project->end_date)->format('Y/m/d') : '-' }}</td>
                                                <td>
                                                    @if(!empty($project->image))
                                                        <img src="{{ asset($project->image) }}" alt="{{$project->name }}" style="max-width: 100px; height: auto;">
                                                    @else
                                                        <img src="{{ asset('back/assets/images/default-project.png') }}" alt="بدون تصویر" style="max-width: 100px; height: auto;">
                                                    @endif
                                                </td>
                                                <td class="text-center">
                                                    <a href="{{ route('admin.projects.edit', $project->id) }}" class="btn btn-success mr-1 waves-effect waves-light">ویرایش</a>
                                                    <button type="button" data-id="{{ $project->id }}" data-action="{{ route('admin.projects.destroy', $project->id) }}" class="btn btn-danger mr-1 waves-effect waves-light btn-delete" data-toggle="modal" data-target="#delete-modal">حذف</button>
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
                            <h4 class="card-title">لیست پروژه‌ها</h4>
                        </div>
                        <div class="card-content">
                            <div class="card-body">
                                <div class="card-text">
                                    <p>هیچ پروژه‌ای برای نمایش وجود ندارد!</p>
                                    <a href="{{ route('admin.projects.create') }}" class="btn btn-primary waves-effect waves-light">افزودن پروژه جدید</a>
                                </div>
                            </div>
                        </div>
                    </section>
                @endif
                {{ $projects->links() }}

                <!-- مودال حذف -->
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
                                با حذف پروژه دیگر قادر به بازیابی آن نخواهید بود.
                            </div>
                            <div class="modal-footer">
                                <form action="#" id="project-delete-form">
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
    <script src="{{ asset('back/assets/js/pages/projects/index.js') }}"></script>
@endpush
