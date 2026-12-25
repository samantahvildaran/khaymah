$(document).ready(function() {
    // نمایش/مخفی کردن فیلد کد تخفیف دستی
    $('#discount-option').change(function() {
        $('#manual-discount').toggle($(this).val() === 'manual');
    });

    // تابع برای فرمت کردن عدد به صورت سه‌رقم سه‌رقم
    function formatNumber(value) {
        let cleanValue = Math.floor(parseFloat(value.replace(/[^\d.]/g, '')) || 0).toString();
        return cleanValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
    // تابع برای حذف کاما و تبدیل به عدد خالص
    function unformatNumber(value) {
        return parseFloat(value.replace(/,/g, '')) || 0;
    }

    // انتخاب اینپوت مقدار
    let valueInput = $('[name="value"]');

    // اعمال فرمت اولیه موقع لود صفحه
    if (valueInput.val()) {
        valueInput.val(formatNumber(valueInput.val()));
    }

    // فرمت کردن مقدار هنگام تایپ یا تغییر نوع محاسبه
    $('#calculation_type').change(function() {
        let value = valueInput.val();
        if ($(this).val() === 'fixed') {
            valueInput.val(formatNumber(value));
        } else if ($(this).val() === 'percentage') {
            valueInput.val(unformatNumber(value));
        }
    });

    valueInput.on('input', function() {
        let calculationType = $('#calculation_type').val();
        let value = $(this).val();
        if (calculationType === 'fixed') {
            $(this).val(formatNumber(value));
        } else if (calculationType === 'percentage') {
            $(this).val(unformatNumber(value));
        }
    });

    // اعتبارسنجی فرم
    $('#campaign-create-form').validate({
        rules: {
            name: { required: true, maxlength: 255 },
            calculation_type: { required: true },
            value: { required: true, number: true, min: 1 },
            points: { required: true, number: true, min: 1 },
            discount_option: { required: true },
            discount_code: { required: function() { return $('#discount-option').val() === 'manual'; } }
        },
        messages: {
            name: { required: "لطفا نام کمپین را وارد کنید", maxlength: "نام کمپین نمی‌تواند بیشتر از 255 کاراکتر باشد" },
            calculation_type: { required: "لطفا نوع محاسبه را انتخاب کنید" },
            value: { required: "لطفا مقدار را وارد کنید", number: "لطفا یک عدد معتبر وارد کنید", min: "مقدار نمی‌تواند منفی باشد" },
            points: { required: "لطفا امتیازات را وارد کنید", number: "لطفا یک عدد معتبر وارد کنید", min: "امتیازات نمی‌تواند منفی باشد" },
            discount_option: { required: "لطفا گزینه کد تخفیف را انتخاب کنید" },
            discount_code: { required: "لطفا کد تخفیف را وارد کنید" }
        }
    });

    // ارسال فرم
    $('#campaign-create-form').submit(function(e) {
        e.preventDefault();

        if ($(this).valid() && !$(this).data('disabled')) {
            var formData = new FormData(this);
            var value = unformatNumber(valueInput.val()); // حذف جداکننده‌ها
            formData.set('value', value);

            if ($('#discount-option').val() === 'auto') {
                formData.delete('discount_code');
            }

            $.ajax({
                url: $(this).attr('action'),
                type: 'POST',
                data: formData,
                success: function(data) {
                    $(this).data('disabled', true);
                    window.location.href = BASE_URL + "/loyalty/campaigns";
                },
                error: function(xhr) {
                    if (xhr.status === 422) {
                        var errors = xhr.responseJSON.errors;
                        $.each(errors, function(key, value) {
                            $('[name="' + key + '"]').next('.text-danger').remove();
                            $('[name="' + key + '"]').after('<span class="text-danger">' + value[0] + '</span>');
                        });
                    } else {
                        toastr.error('خطایی رخ داده است. لطفا دوباره تلاش کنید.');
                    }
                },
                beforeSend: function(xhr) {
                    block('#main-card');
                    xhr.setRequestHeader('X-CSRF-TOKEN', $('meta[name="csrf-token"]').attr('content'));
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
