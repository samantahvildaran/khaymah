 $(document).ready(function() {
    $('#discount-option').change(function() {
        if ($(this).val() === 'manual') {
            $('#manual-discount').show();
        } else {
            $('#manual-discount').hide();
        }
    });

    // فرمت کردن مقدار بر اساس نوع محاسبه
    function formatValue() {
        var calculationType = $('#calculation_type').val();
        var valueField = $('[name="value"]');
        var value = parseFloat(valueField.val().replace(/,/g, '')) || 0;

        if (calculationType === 'fixed') {
            valueField.val(Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','));
        } else if (calculationType === 'percentage') {
            valueField.val(Math.round(value));
        }
    }

    $('#calculation_type').change(formatValue);
    $('[name="value"]').on('input', formatValue);
    formatValue(); // فرمت اولیه هنگام لود صفحه

    jQuery('#campaign-edit-form').validate({
        rules: {
            name: { required: true, maxlength: 255 },
            calculation_type: { required: true },
            value: { required: true, number: true, min: 0 },
            discount_option: { required: true },
            discount_code: { required: function() { return $('#discount-option').val() === 'manual'; } }
        },
        messages: {
            name: { required: "لطفا نام کمپین را وارد کنید", maxlength: "نام کمپین نمی‌تواند بیشتر از 255 کاراکتر باشد" },
            calculation_type: { required: "لطفا نوع محاسبه را انتخاب کنید" },
            value: { required: "لطفا مقدار را وارد کنید", number: "لطفا یک عدد معتبر وارد کنید", min: "مقدار نمی‌تواند منفی باشد" },
            discount_option: { required: "لطفا گزینه کد تخفیف را انتخاب کنید" },
            discount_code: { required: "لطفا کد تخفیف را وارد کنید" }
        }
    });

    $('#campaign-edit-form').submit(function (e) {
        e.preventDefault();

        if ($(this).valid() && !$(this).data('disabled')) {
            var formData = new FormData(this);
            // حذف کاما از مقدار قبل از ارسال
            var value = $('[name="value"]').val().replace(/,/g, '');
            formData.set('value', value);

            $.ajax({
                url: $(this).attr('action'),
                type: 'POST',
                data: formData,
                success: function (data) {
                    $(this).data('disabled', true);
                    window.location.href = BASE_URL + "/loyalty/campaigns";
                },
                error: function (xhr) {
                    if (xhr.status === 422) {
                        var errors = xhr.responseJSON.errors;
                        $.each(errors, function (key, value) {
                            $('[name="' + key + '"]').next('.text-danger').remove();
                            $('[name="' + key + '"]').after('<span class="text-danger">' + value[0] + '</span>');
                        });
                    } else {
                        toastr.error('خطایی رخ داده است. لطفا دوباره تلاش کنید.');
                    }
                },
                beforeSend: function (xhr) {
                    block('#main-card');
                    xhr.setRequestHeader('X-CSRF-TOKEN', $('meta[name="csrf-token"]').attr('content'));
                },
                complete: function () {
                    unblock('#main-card');
                },
                cache: false,
                contentType: false,
                processData: false
            });
        }
    });
});
