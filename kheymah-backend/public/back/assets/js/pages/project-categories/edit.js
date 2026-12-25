$(document).ready(function() {
    // اعتبارسنجی فرم
    jQuery('#category-update-form').validate({
        rules: {
            name: {
                required: true,
                maxlength: 255
            },
            description: {
                maxlength: 1000
            }
        },
        messages: {
            name: {
                required: "لطفاً نام دسته‌بندی را وارد کنید",
                maxlength: "نام دسته‌بندی نمی‌تواند بیشتر از 255 کاراکتر باشد"
            },
            description: {
                maxlength: "توضیحات نمی‌تواند بیشتر از 1000 کاراکتر باشد"
            }
        },
        errorElement: 'span',
        errorClass: 'text-danger',
        highlight: function(element) {
            $(element).addClass('border-danger');
        },
        unhighlight: function(element) {
            $(element).removeClass('border-danger');
        }
    });

    // ارسال فرم با AJAX
    $('#category-update-form').submit(function(e) {
        e.preventDefault();

        var form = $(this);

        if (form.valid() && !form.data('disabled')) {
            var formData = new FormData(this);

            $.ajax({
                url: form.attr('action'),
                type: 'PUT',
                data: formData,
                success: function(data) {
                    if (data == 'success') {
                        form.data('disabled', true);
                        toastr.success('دسته‌بندی با موفقیت به‌روزرسانی شد.');
                        window.location.href = form.data('redirect');
                    }
                },
                error: function(xhr) {
                    // بررسی خطای 422 (خطای اعتبارسنجی)
                    if (xhr.status === 422) {
                        var errors = xhr.responseJSON.errors;
                        // پاک کردن خطاهای قبلی
                        $('.text-danger').text('').hide();
                        // نمایش خطاها
                        $.each(errors, function(key, messages) {
                            // نمایش خطا در کنار فیلد مربوطه (اگر وجود داشته باشد)
                            var fieldError = $(`#${key}_error`);
                            if (fieldError.length) {
                                fieldError.text(messages[0]).show();
                            }
                            // نمایش خطا با toastr
                            toastr.error(messages[0], 'خطا در ' + key.replace('_', ' '));
                        });
                    } else {
                        // خطاهای دیگر (مثل 500 یا مشکلات سرور)
                        toastr.error('خطایی رخ داده است. لطفاً دوباره تلاش کنید.');
                    }
                },

                beforeSend: function(xhr) {
                    block('#main-card');
                    xhr.setRequestHeader(
                        'X-CSRF-TOKEN',
                        $('meta[name="csrf-token"]').attr('content')
                    );
                },
                complete: function() {
                    unblock('#main-card');
                },
                cache: false,
                contentType: false,
                processData: false
            });
        }
    });
});
