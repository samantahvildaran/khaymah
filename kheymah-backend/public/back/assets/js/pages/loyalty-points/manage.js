$(document).ready(function() {
    // تابع برای فرمت کردن عدد به صورت سه‌رقم سه‌رقم بدون اعشار
    function formatNumber(value) {
        // حذف همه کاراکترهای غیرعددی و اعشار
        let cleanValue = Math.floor(parseFloat(value.replace(/[^\d.]/g, '')) || 0).toString();
        return cleanValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    // تابع برای حذف کاما و تبدیل به عدد خالص
    function unformatNumber(value) {
        return parseInt(value.replace(/,/g, '')) || 0;
    }

    // اعمال فرمت اولیه به اینپوت موقع لود صفحه
    let perAmountInput = $('.number-format');
    if (perAmountInput.val()) {
        perAmountInput.val(formatNumber(perAmountInput.val()));
    }

    // فرمت کردن موقع تایپ یا تغییر مقدار
    perAmountInput.on('input', function() {
        let value = $(this).val();
        $(this).val(formatNumber(value));
    });

    // ارسال فرم با Ajax
    $('#point-manage-form').on('submit', function(e) {
        e.preventDefault();

        // حذف کاما از مقدار قبل از ارسال به سرور
        let formData = $(this).serializeArray();
        formData.forEach(function(item) {
            if (item.name === 'per_amount') {
                item.value = unformatNumber(item.value);
            }
        });

        $.ajax({
            url: $(this).attr('action'),
            method: 'POST',
            data: formData,
            success: function(response) {
                Swal.fire({
                    icon: 'success',
                    title: 'موفقیت',
                    text: 'تغییرات با موفقیت ذخیره شد!',
                    confirmButtonText: 'باشه'
                });
            },
            error: function(xhr) {
                let errorMessage = 'خطایی رخ داد. لطفاً دوباره تلاش کنید.';
                if (xhr.status === 422) {
                    let errors = xhr.responseJSON.errors;
                    errorMessage = Object.values(errors).flat().join('\n');
                }
                Swal.fire({
                    icon: 'error',
                    title: 'خطا',
                    text: errorMessage,
                    confirmButtonText: 'باشه'
                });
            }
        });
    });

    // اعتبارسنجی فرم با jquery.validate
    $('#point-manage-form').validate({
        rules: {
            point: {
                required: true,
                number: true,
                min: 0
            },
            per_amount: {
                required: true,
                number: true,
                min: 1
            }
        },
        messages: {
            point: {
                required: 'لطفاً امتیاز را وارد کنید',
                number: 'امتیاز باید عدد باشد',
                min: 'امتیاز نمی‌تواند کمتر از 0 باشد'
            },
            per_amount: {
                required: 'لطفاً مبلغ را وارد کنید',
                number: 'مبلغ باید عدد باشد',
                min: 'مبلغ نمی‌تواند کمتر از 1 باشد'
            }
        },
        errorElement: 'span',
        errorPlacement: function(error, element) {
            error.addClass('text-danger');
            error.insertAfter(element);
        },
        ignore: [],
        onfocusout: function(element) {
            this.element(element);
        },
        onkeyup: function(element) {
            this.element(element);
        },
        highlight: function(element) {
            $(element).addClass('is-invalid');
        },
        unhighlight: function(element) {
            $(element).removeClass('is-invalid');
        },
        normalizer: function(value) {
            if (this.currentForm.elements.per_amount === this.element()) {
                return unformatNumber(value); // تبدیل مقدار به عدد خالص
            }
            return value;
        }
    });
});
