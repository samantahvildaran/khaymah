$(document).ready(function () {
    let certificateIndex = window.appData.certificateIndex;
    let clientIndex = window.appData.clientIndex;
    let personnelIndex = window.appData.personnelIndex;
    let storeIndex = window.appData.storeIndex;
    let achievementIndex = window.appData.achievementIndex;
    let faqIndex = window.appData.faqIndex;
    let historyIndex = window.appData.historyIndex;
    let socialIndex = $('#social-media-container .social-media-row').length;
    let customerReviewIndex = window.appData.customerReviewIndex || $('#customer-reviews-container .customer-review-row').length;

    // Add Certificate
    $('#add-certificate').click(function () {
        $('#certificates-container').append(`
            <div class="row certificate-row mb-3 align-items-center">
                <div class="col-md-4">
                    <input type="text" class="form-control" name="certificates[new_${certificateIndex}][title]" placeholder="عنوان">
                </div>
                <div class="col-md-4">
                    <input type="file" class="form-control" name="certificates[new_${certificateIndex}][image]" accept="image/*">
                </div>
                <div class="col-md-2">
                    <button type="button" class="btn btn-danger remove-certificate">حذف</button>
                </div>
            </div>
        `);
        certificateIndex++;
    });

    // Add Client
    $('#add-client').click(function () {
        $('#clients-container').append(`
            <div class="row client-row mb-3 align-items-center">
                <div class="col-md-6">
                    <input type="file" class="form-control" name="clients[new_${clientIndex}][logo]" accept="image/*">
                </div>
                <div class="col-md-2">
                    <button type="button" class="btn btn-danger remove-client">حذف</button>
                </div>
            </div>
        `);
        clientIndex++;
    });

    // Add Customer Review
    $('#add-customer-review').on('click', function () {
        let html = `
            <div class="row customer-review-row mb-3 align-items-center">
                <div class="col-md-3">
                    <input type="text" class="form-control" name="customer_reviews[new_${customerReviewIndex}][name]" placeholder="نام">
                </div>
                <div class="col-md-3">
                    <textarea class="form-control" name="customer_reviews[new_${customerReviewIndex}][short_description]" rows="3" placeholder="توضیح کوتاه"></textarea>
                </div>
                <div class="col-md-3">
                    <textarea class="form-control" name="customer_reviews[new_${customerReviewIndex}][description]" rows="3" placeholder="توضیح کامل"></textarea>
                </div>
                <div class="col-md-3">
                    <input type="file" class="form-control" name="customer_reviews[new_${customerReviewIndex}][image]" accept="image/*">
                </div>
                <div class="col-md-2 mt-3">
                    <button type="button" class="btn btn-danger remove-customer-review">حذف</button>
                </div>
            </div>
        `;
        $('#customer-reviews-container').append(html);
        window.appData.customerReviewIndex = customerReviewIndex + 1;
    });

    // Add Personnel
    $('#add-personnel').click(function () {
        $('#personnel-container').append(`
            <div class="row personnel-row mb-3 align-items-center">
                <div class="col-md-3">
                    <input type="text" class="form-control" name="personnel[new_${personnelIndex}][name]" placeholder="نام">
                </div>
                <div class="col-md-3">
                    <input type="text" class="form-control" name="personnel[new_${personnelIndex}][position]" placeholder="سمت">
                </div>
                <div class="col-md-3">
                    <input type="file" class="form-control" name="personnel[new_${personnelIndex}][image]" accept="image/*">
                </div>
                <div class="col-md-2">
                    <button type="button" class="btn btn-danger remove-personnel">حذف</button>
                </div>
            </div>
        `);
        personnelIndex++;
    });

    // Add Store
    $('#add-store').click(function () {
        $('#stores-container').append(`
            <div class="row store-row mb-3 align-items-center">
                <div class="col-md-3">
                    <input type="text" class="form-control" name="stores[new_${storeIndex}][name]" placeholder="نام فروشگاه">
                </div>
                <div class="col-md-3">
                    <input type="file" class="form-control" name="stores[new_${storeIndex}][image]" accept="image/*">
                </div>
                <div class="col-md-3">
                    <input type="text" class="form-control" name="stores[new_${storeIndex}][phone]" placeholder="شماره تماس">
                </div>
                <div class="col-md-3">
                    <input type="text" class="form-control" name="stores[new_${storeIndex}][address]" placeholder="آدرس">
                </div>
                <div class="col-md-3 mt-3">
                    <input type="text" class="form-control" name="stores[new_${storeIndex}][postal_code]" placeholder="کدپستی">
                </div>
                <div class="col-md-3 mt-3">
                    <input type="email" class="form-control" name="stores[new_${storeIndex}][email]" placeholder="ایمیل">
                </div>
                <div class="col-md-3 mt-3">
                    <input type="text" class="form-control" name="stores[new_${storeIndex}][location]" placeholder="لینک لوکیشن">
                </div>
                <div class="col-md-2 mt-3">
                    <button type="button" class="btn btn-danger remove-store">حذف</button>
                </div>
            </div>
        `);
        storeIndex++;
    });

    // Add FAQ
    $('#add-faq').click(function () {
        $('#faqs-container').append(`
            <div class="row faq-row mb-3 align-items-center">
                <div class="col-md-4">
                    <input type="text" class="form-control" name="faqs[new_${faqIndex}][question]" placeholder="سوال">
                </div>
                <div class="col-md-4">
                    <input type="text" class="form-control" name="faqs[new_${faqIndex}][answer]" placeholder="جواب">
                </div>
                <div class="col-md-2">
                    <button type="button" class="btn btn-danger remove-faq">حذف</button>
                </div>
            </div>
        `);
        faqIndex++;
    });

    // Add Achievement
    $('#add-achievement').click(function () {
        $('#achievements-container').append(`
            <div class="row achievement-row mb-3 align-items-center">
                <div class="col-md-4">
                    <input type="text" class="form-control" name="achievements[new_${achievementIndex}][title]" placeholder="عنوان">
                </div>
                <div class="col-md-4">
                    <input type="text" class="form-control" name="achievements[new_${achievementIndex}][value]" placeholder="مقدار">
                </div>
                <div class="col-md-2">
                    <button type="button" class="btn btn-danger remove-achievement">حذف</button>
                </div>
            </div>
        `);
        achievementIndex++;
    });

    // Add History
    $('#add-history').click(function () {
        $('#histories-container').append(`
            <div class="row history-row mb-3 align-items-center">
                <div class="col-md-3">
                    <input type="number" class="form-control" name="histories[new_${historyIndex}][number]" placeholder="عدد">
                </div>
                <div class="col-md-3">
                    <input type="text" class="form-control" name="histories[new_${historyIndex}][title]" placeholder="عنوان">
                </div>
                <div class="col-md-3">
                    <input type="text" class="form-control" name="histories[new_${historyIndex}][subtitle]" placeholder="زیرعنوان">
                </div>
                <div class="col-md-2">
                    <button type="button" class="btn btn-danger remove-history">حذف</button>
                </div>
            </div>
        `);
        historyIndex++;
    });

    // Add Social Media
    $('#add-social').click(function () {
        $('#social-media-container').append(`
            <div class="input-group mb-2 social-media-row d-flex align-items-center">
                <input type="text" class="form-control" name="social_media_keys[]" placeholder="نام شبکه (مثل twitter)">
                <input type="text" class="form-control ml-2" name="social_media_values[]" placeholder="لینک">
                <button type="button" class="btn btn-danger ml-2 remove-social">حذف</button>
            </div>
        `);
        socialIndex++;
    });

    // Remove Items
    $(document).on('click', '.remove-certificate', function () {
        $(this).closest('.certificate-row').remove();
    });
    $(document).on('click', '.remove-client', function () {
        $(this).closest('.client-row').remove();
    });
    $(document).on('click', '.remove-customer-review', function () {
        $(this).closest('.customer-review-row').remove();
    });
    $(document).on('click', '.remove-personnel', function () {
        $(this).closest('.personnel-row').remove();
    });
    $(document).on('click', '.remove-store', function () {
        $(this).closest('.store-row').remove();
    });
    $(document).on('click', '.remove-faq', function () {
        $(this).closest('.faq-row').remove();
    });
    $(document).on('click', '.remove-achievement', function () {
        $(this).closest('.achievement-row').remove();
    });
    $(document).on('click', '.remove-history', function () {
        $(this).closest('.history-row').remove();
    });
    $(document).on('click', '.remove-social', function () {
        $(this).closest('.social-media-row').remove();
    });

    // Handle Remove File Buttons (Images and Videos)
    $(document).on('click', '.remove-image-btn', function () {
        const checkboxId = $(this).data('checkbox');
        $(`#${checkboxId}`).prop('checked', true);
        $(this).closest('.image-preview, .video-preview').hide();
    });

    // Form Submission with Ajax
    $('#about-us-form').submit(function (e) {
        e.preventDefault();
        var formData = new FormData(this);

        // Remove empty file inputs to prevent sending unnecessary data
        $('input[type="file"]').each(function () {
            if (!this.files.length) {
                formData.delete(this.name);
            }
        });

        $.ajax({
            url: $(this).attr('action'),
            type: 'POST',
            data: formData,
            success: function (data) {
                toastr.success('اطلاعات با موفقیت به‌روزرسانی شد.');
            },
            error: function (xhr) {
                if (xhr.status === 422) {
                    var errors = xhr.responseJSON.errors;
                    $.each(errors, function (key, value) {
                        $('[name="' + key + '"]').after('<span class="text-danger">' + value[0] + '</span>');
                    });
                } else {
                    toastr.error('خطایی رخ داده است.');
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
    });

    // Form Validation
    $('#about-us-form').validate({
        rules: {
            'short_description': { maxlength: 1000 },
            'full_description': { maxlength: 10000 },
            'slogan': { maxlength: 255 },
            'email': { email: true },
            'phone': { maxlength: 20 },
            'address': { maxlength: 500 },
            'certificates.*.title': { required: true, maxlength: 255 },
            'personnel.*.name': { required: true, maxlength: 255 },
            'personnel.*.position': { required: true, maxlength: 255 },
            'achievements.*.title': { required: true, maxlength: 255 },
            'achievements.*.value': { required: true, maxlength: 255 },
            'stores.*.name': { required: true, maxlength: 255 },
            'faqs.*.question': { required: true, maxlength: 255 },
            'faqs.*.answer': { required: true, maxlength: 255 },
            'histories.*.number': { required: true, digits: true, min: 0 },
            'histories.*.title': { required: true, maxlength: 255 },
            'histories.*.subtitle': { required: true, maxlength: 255 },
            'middle_image': { accept: "image/*" },
            'teaser_video': { accept: "video/mp4" },
            'cover_video': { accept: "image/*" }
        },
        messages: {
            'short_description': { maxlength: "متن کوتاه نمی‌تواند بیشتر از 1000 کاراکتر باشد" },
            'full_description': { maxlength: "متن کامل نمی‌تواند بیشتر از 10000 کاراکتر باشد" },
            'slogan': { maxlength: "شعار نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد" },
            'email': { email: "لطفاً یک ایمیل معتبر وارد کنید" },
            'phone': { maxlength: "تلفن نمی‌تواند بیشتر از ۲۰ کاراکتر باشد" },
            'address': { maxlength: "آدرس نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد" },
            'certificates.*.title': {
                required: "عنوان گواهینامه الزامی است",
                maxlength: "عنوان نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"
            },
            'personnel.*.name': {
                required: "نام پرسنل الزامی است",
                maxlength: "نام نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"
            },
            'personnel.*.position': {
                required: "سمت پرسنل الزامی است",
                maxlength: "سمت نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"
            },
            'achievements.*.title': {
                required: "عنوان دستاورد الزامی است",
                maxlength: "عنوان نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"
            },
            'achievements.*.value': {
                required: "مقدار دستاورد الزامی است",
                maxlength: "مقدار نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"
            },
            'stores.*.name': {
                required: "نام فروشگاه الزامی است",
                maxlength: "نام نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"
            },
            'faqs.*.question': {
                required: "سوال الزامی است",
                maxlength: "سوال نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"
            },
            'faqs.*.answer': {
                required: "جواب الزامی است",
                maxlength: "جواب نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"
            },
            'histories.*.number': {
                required: "عدد الزامی است",
                digits: "لطفاً فقط عدد وارد کنید",
                min: "عدد نمی‌تواند منفی باشد"
            },
            'histories.*.title': {
                required: "عنوان الزامی است",
                maxlength: "عنوان نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"
            },
            'histories.*.subtitle': {
                required: "زیرعنوان الزامی است",
                maxlength: "زیرعنوان نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"
            },
            'middle_image': { accept: "لطفاً فقط فایل تصویری آپلود کنید" },
            'teaser_video': { accept: "لطفاً فقط فایل MP4 آپلود کنید" },
            'cover_video': { accept: "لطفاً فقط فایل تصویری آپلود کنید" }
        }
    });
});
