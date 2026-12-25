$(document).ready(function() {
    // Initialize tooltips
    $('.landing-row').tooltip();

    // Handle delete button click
    $(document).on('click', '.btn-delete', function() {
        $('#landing-delete-form').attr('action', $(this).data('action'));
        $('#landing-delete-form').data('id', $(this).data('id'));
    });

    // Handle delete form submission
    $('#landing-delete-form').submit(function(e) {
        e.preventDefault();

        $('#delete-modal').modal('hide');

        var form = this;
        var formData = new FormData(this);

        $.ajax({
            url: $(this).attr('action'),
            type: 'POST',
            data: formData,
            success: function(data) {
                // Remove landing row
                $('#landing-' + $(form).data('id') + '-tr').remove();

                toastr.success('لندینگ با موفقیت حذف شد.');

                // Check if table is empty
                if ($('tbody tr').length === 0) {
                    var url = window.location.href;
                    $(".app-content").load(url + " .app-content > *");
                }
            },
            beforeSend: function(xhr) {
                block('#main-card');
                xhr.setRequestHeader("X-CSRF-TOKEN", $('meta[name="csrf-token"]').attr('content'));
            },
            complete: function() {
                unblock('#main-card');
            },
            error: function(xhr) {
                toastr.error('خطایی در حذف لندینگ رخ داد.');
            },
            cache: false,
            contentType: false,
            processData: false
        });
    });

    // Handle copy link on row click
    $('.landing-row').on('click', function(e) {
        // Prevent copying if clicking on buttons or links
        if ($(e.target).is('a, button, i')) {
            return;
        }

        var link = $(this).data('landing-link');

        // Create temporary input to copy text
        var $tempInput = $('<input>');
        $('body').append($tempInput);
        $tempInput.val(link).select();
        document.execCommand('copy');
        $tempInput.remove();

        toastr.success('لینک لندینگ کپی شد!');
    });
});
