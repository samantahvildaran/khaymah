$(document).on('click', '.btn-delete', function () {
    $('#project-delete-form').attr('action', $(this).data('action'));
    $('#project-delete-form').data('id', $(this).data('id'));
});

$('#project-delete-form').submit(function (e) {
    e.preventDefault();

    $('#delete-modal').modal('hide');

    var form = this;
    var formData = new FormData(this);

    $.ajax({
        url: $(this).attr('action'),
        type: 'DELETE',
        data: formData,
        success: function (data) {
            $('#project-' + $(form).data('id') + '-tr').remove();
            toastr.success('پروژه با موفقیت حذف شد.');
            var url = window.location.href;
            $('.app-content').load(url + ' .app-content > *');
        },
        error: function (xhr) {
            toastr.error('خطایی رخ داده است. لطفاً دوباره تلاش کنید.');
        },
        beforeSend: function (xhr) {
            block('#main-card');
            xhr.setRequestHeader(
                'X-CSRF-TOKEN',
                $('meta[name="csrf-token"]').attr('content')
            );
        },
        complete: function () {
            unblock('#main-card');
        },
        cache: false,
        contentType: false,
        processData: false
    });
});
