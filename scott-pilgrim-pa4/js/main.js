$(document).ready(function () {
    if ($('.bxslider').length) {
        $('.bxslider').bxSlider({
            mode: 'fade',
            captions: false,
            auto: true,
            pause: 3500,
            speed: 700,
            controls: true,
            pager: true,
            adaptiveHeight: true
        });
    }
});
