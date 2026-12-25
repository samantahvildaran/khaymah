$(document).ready(function() {
    // Initialize CKEditor
    if (typeof CKEDITOR !== 'undefined') {
        CKEDITOR.replace('content');
    }

    // Initialize Select2 for project dropdown
    $('#project_id').select2({
        rtl: true,
        width: '100%'
    });

    // Validate form with jQuery validation plugin
    $('#landing-edit-form').validate({
        errorClass: 'invalid-feedback animated fadeInDown',
        errorPlacement: function(error, e) {
            jQuery(e).parents('.form-group').append(error);
        },
        highlight: function(e) {
            jQuery(e)
              .closest('.form-group')
              .find('input, select')
              .removeClass('is-invalid')
              .addClass('is-invalid');
        },
        success: function(e) {
            jQuery(e)
              .closest('.form-group')
              .find('input, select')
              .removeClass('is-invalid');
            jQuery(e).remove();
        },
        invalidHandler: function(form, validator) {
            if (!validator.numberOfInvalids()) return;

            $('html, body').animate(
              {
                  scrollTop: $(validator.errorList[0].element).offset().top - 150
              },
              200
            );

            $(validator.errorList[0].element).focus();
        },
        rules: {
            title: {
                required: true,
                maxlength: 255
            },
            slug: {
                required: true,
                maxlength: 255
            },
            project_category_id: {
                required: true
            },
            'attributes[][name]': {
                maxlength: 255
            },
            'attributes[][value]': {
                maxlength: 255
            }
        },
        messages: {
            title: {
                required: 'لطفا عنوان لندینگ را وارد کنید',
                maxlength: 'عنوان نمی‌تواند بیش از 255 کاراکتر باشد'
            },
            slug: {
                required: 'لطفا URL را وارد کنید',
                maxlength: 'URL نمی‌تواند بیش از 255 کاراکتر باشد'
            },
            project_category_id: {
                required: 'لطفا یک پروژه انتخاب کنید'
            },
            'attributes[][name]': {
                maxlength: 'نام ویژگی نمی‌تواند بیش از 255 کاراکتر باشد'
            },
            'attributes[][value]': {
                maxlength: 'مقدار ویژگی نمی‌تواند بیش از 255 کاراکتر باشد'
            }
        },
        submitHandler: function(form) {
            if ($(form).valid() && !$(form).data('disabled')) {
                var formData = new FormData(form);

                // Add CKEditor content
                if (typeof CKEDITOR !== 'undefined') {
                    formData.set('content', CKEDITOR.instances.content.getData());
                }

                $.ajax({
                    url: $(form).attr('action'),
                    type: 'POST',
                    data: formData,
                    processData: false,
                    contentType: false,
                    beforeSend: function(xhr) {
                        block('#main-card');
                        xhr.setRequestHeader(
                          'X-CSRF-TOKEN',
                          $('meta[name="csrf-token"]').attr('content')
                        );
                    },
                    success: function(data) {
                        $(form).data('disabled', true);
                        toastr.success('لندینگ با موفقیت ویرایش شد.');
                        setTimeout(function() {
                            window.location.href = $(form).data('redirect');
                        }, 1000);
                    },
                    error: function(xhr) {
                        toastr.error('خطایی در ویرایش لندینگ رخ داد.');
                    },
                    complete: function() {
                        unblock('#main-card');
                    }
                });
            }
        }
    });

    // Slug generator
    $('#generate-landing-slug').click(function(e) {
        e.preventDefault();
        var title = $('input[name="title"]').val();
        var generateSlugUrl = $('#landing-edit-form').data('generate-slug');

        if (title) {
            $('#slug-spinner').show();
            $.ajax({
                url: generateSlugUrl,
                type: 'POST',
                data: {
                    title: title,
                    _token: $('meta[name="csrf-token"]').attr('content')
                },
                success: function(response) {
                    if (response.slug) {
                        $('#slug').val(response.slug);
                    }
                },
                error: function() {
                    toastr.error('خطایی در ایجاد URL رخ داد.');
                },
                complete: function() {
                    $('#slug-spinner').hide();
                }
            });
        } else {
            toastr.warning('لطفا ابتدا عنوان را وارد کنید.');
        }
    });

    // Handle adding new attribute fields
    let attributeIndex = $('.attribute-row').length;
    $('#add-attribute').click(function() {
        const attributeRow = `
            <div class="attribute-row row mb-2">
                <div class="col-md-5">
                    <input type="text" class="form-control" name="attributes[${attributeIndex}][name]" placeholder="نام ویژگی">
                </div>
                <div class="col-md-5">
                    <input type="text" class="form-control" name="attributes[${attributeIndex}][value]" placeholder="مقدار ویژگی">
                </div>
                <div class="col-md-2">
                    <button type="button" class="btn btn-danger btn-remove-attribute waves-effect waves-light"><i class="feather icon-trash"></i></button>
                </div>
            </div>`;
        $('#attributes-container').append(attributeRow);
        attributeIndex++;
    });

    // Handle removing attribute fields
    $(document).on('click', '.btn-remove-attribute', function() {
        if ($('.attribute-row').length > 1) {
            $(this).closest('.attribute-row').remove();
        } else {
            toastr.warning('حداقل یک ویژگی باید باقی بماند.');
        }
    });
});
