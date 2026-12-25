$(document).ready(function() {
    $(document).on('click', '.btn-delete', function () {
        $('#category-delete-form').attr('action', $(this).data('action'));
        $('#category-delete-form').data('id', $(this).data('id'));
    });

    $(document).ready(function() {
        $(document).on('click', '.btn-delete', function () {
            $('#category-delete-form').attr('action', $(this).data('action'));
            $('#category-delete-form').data('id', $(this).data('id'));
        });

        $('#category-delete-form').submit(function (e) {
            e.preventDefault();

            $('#delete-modal').modal('hide');

            var form = this;
            var actionUrl = $(this).attr('action');
            var categoryId = $(this).data('id');

            $.ajax({
                url: actionUrl,
                type: 'DELETE', // Use DELETE for RESTful deletion
                data: {
                    _token: $('meta[name="csrf-token"]').attr('content') // CSRF token
                },
                dataType: 'json', // Expect JSON response
                success: function (data) {
                    if (data.status === 'success') {
                        $('#category-' + categoryId + '-tr').remove();
                        toastr.success(data.message || 'دسته‌بندی با موفقیت حذف شد.');
                        var url = window.location.href;
                        $('.app-content').load(url + ' .app-content > *');
                    } else {
                        toastr.error(data.message || 'خطایی رخ داده است.');
                    }
                },
                error: function (xhr) {
                    var errorMessage = xhr.responseJSON && xhr.responseJSON.message
                        ? xhr.responseJSON.message
                        : 'خطایی رخ داده است. لطفاً دوباره تلاش کنید.';
                    if (xhr.responseJSON && xhr.responseJSON.error_code === 'error-category-has-project-cant-delete') {
                        errorMessage = 'این دسته‌بندی پروژه‌های مرتبط دارد و نمی‌تواند حذف شود.';
                    }
                    toastr.error(errorMessage);
                },
                beforeSend: function () {
                    block('#main-card');
                },
                complete: function () {
                    unblock('#main-card');
                }
            });
        });
    });
});
