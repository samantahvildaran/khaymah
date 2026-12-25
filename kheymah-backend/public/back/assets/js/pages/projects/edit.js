$(document).ready(function() {
    // تنظیم تاریخ‌نگار فارسی برای تاریخ شروع
    $('#start_date_picker').pDatepicker({
        format: 'YYYY/MM/DD',
        initialValue: false,
        autoClose: true,
        altField: '#start_date',
        altFormat: 'YYYY-MM-DD',
        onSelect: function(unixDate) {
            var date = $('#start_date').val();
            $('#start_date').val(date.toEnglishDigit());
        }
    });

    // تنظیم تاریخ‌نگار فارسی برای تاریخ پایان
    $('#end_date_picker').pDatepicker({
        format: 'YYYY/MM/DD',
        initialValue: false,
        autoClose: true,
        altField: '#end_date',
        altFormat: 'YYYY-MM-DD',
        onSelect: function(unixDate) {
            var date = $('#end_date').val();
            $('#end_date').val(date.toEnglishDigit());
        }
    });

    // تنظیم select2 برای دسته‌بندی
    $('#category_id').select2({
        rtl: true,
        width: '100%',
        placeholder: 'انتخاب دسته‌بندی'
    });

    // مدیریت پیش‌نمایش تصویر
    $('#project-image').on('change', function(e) {
        const file = e.target.files[0];
        const previewContainer = $('#image-preview');

        if (file && file.type.match('image.*')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                previewContainer.html(`
<div class="preview-container col-md-3 col-sm-4 col-6">
    <img src="${e.target.result}" class="preview-image">
    <button type="button" class="remove-image" data-existing="false">×</button>
</div>
`);
            };
            reader.readAsDataURL(file);
        }
    });

    // حذف تصویر (موجود یا جدید)
    $(document).on('click', '.remove-image', function() {
        const isExisting = $(this).data('existing');
        const previewContainer = $('#image-preview');
        const input = $('#project-image');

        if (isExisting) {
            // اضافه کردن فیلد مخفی برای حذف تصویر موجود
            $('<input>').attr({
                type: 'hidden',
                name: 'delete_image',
                value: '1'
            }).appendTo('#project-update-form');
        }

        // پاک کردن پیش‌نمایش و ورودی فایل
        input.val('');
        previewContainer.empty();
    });

    // اعتبارسنجی فرم
    jQuery('#project-update-form').validate({
        rules: {
            name: {
                required: true,
                maxlength: 255
            },
            category_id: {
                required: true
            },
            start_date: {
                date: true
            },
            end_date: {
                date: true
            },
            image: {
                accept: "image/*"
            }
        },
        messages: {
            name: {
                required: "لطفاً نام پروژه را وارد کنید",
                maxlength: "نام پروژه نمی‌تواند بیشتر از 255 کاراکتر باشد"
            },
            category_id: {
                required: "لطفاً دسته‌بندی را انتخاب کنید"
            },
            start_date: {
                date: "لطفاً تاریخ معتبر وارد کنید"
            },
            end_date: {
                date: "لطفاً تاریخ معتبر وارد کنید"
            },
            image: {
                accept: "فقط فایل‌های تصویری مجاز هستند"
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
    $('#project-update-form').submit(function(e) {
        e.preventDefault();

        var form = $(this);

        if (form.valid() && !form.data('disabled')) {
            var formData = new FormData(this);

            $.ajax({
                url: form.attr('action'),
                type: 'POST',
                data: formData,
                success: function(data) {
                    if (data == 'success') {
                        form.data('disabled', true);
                        toastr.success('پروژه با موفقیت به‌روزرسانی شد.');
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
