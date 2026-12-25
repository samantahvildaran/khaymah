$(document).on('click', '.btn-delete', function () {
    $('#campaign-delete-form').attr('action', $(this).data('action'));
    $('#campaign-delete-form').data('id', $(this).data('id'));
});

$('#campaign-delete-form').submit(function (e) {
    e.preventDefault();

    $('#delete-modal').modal('hide');

    var form = this;
    var formData = new FormData(this);

    $.ajax({
        url: $(this).attr('action'),
        type: 'POST',
        data: formData,
        success: function (data) {
            $('#campaign-' + $(form).data('id') + '-tr').remove();
            toastr.success('کمپین با موفقیت حذف شد.');
            var url = window.location.href;
            $('.app-content').load(url + ' .app-content > *');
        },
        error: function (xhr) {
            toastr.error('خطایی رخ داده است. لطفا دوباره تلاش کنید.');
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
$(document).on('click', '.btn-send-sms-all', function () {
    var action = $(this).data('action');
    console.log('Button clicked, action:', action); // برای دیباگ

    $.ajax({
        url: action,
        type: 'POST', // تغییر به POST
        data: {
            _token: $('meta[name="csrf-token"]').attr('content') // CSRF Token
        },
        success: function (data) {
            toastr.success(data.message || 'در حال ارسال پیامک به کاربران...');
        },
        error: function (xhr) {
            console.log('Error:', xhr); // برای دیباگ
            toastr.error('خطایی رخ داده است. لطفا دوباره تلاش کنید.');
        },
        beforeSend: function () {
            block('#main-card');
        },
        complete: function () {
            unblock('#main-card');
        }
    });
});
