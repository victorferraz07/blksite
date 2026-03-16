/* First-view only JS: hero slider + its text animations */
(function () {
  if (typeof window.jQuery === 'undefined') return;
  var $ = window.jQuery;

  $(function () {
    var $slider = $('.hero-slider-one');
    if ($slider.length && typeof $slider.slick === 'function') {
      $slider.slick({
        dots: false,
        arrows: true,
        prevArrow: $('.prev_a'),
        nextArrow: $('.next_a'),
        lazyLoad: 'ondemand',
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: true,
        fade: true,
        autoplay: true,
        autoplaySpeed: 9000,
        pauseOnHover: false
      });

      if (typeof $slider.slickAnimation === 'function') {
        $slider.slickAnimation();
      }
    }

    // -------------------------------------------------

    // -------------------------------------------------
    // Footer: dynamic year + back-to-top
    // -------------------------------------------------
    var y = new Date().getFullYear();
    var yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = String(y);

    var $toTop = $('.to-top');
    function toggleToTop() {
      if (!$toTop.length) return;
      if (window.scrollY > 400) $toTop.addClass('is-visible');
      else $toTop.removeClass('is-visible');
    }
    toggleToTop();
    window.addEventListener('scroll', toggleToTop, { passive: true });

    $toTop.on('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

  });
})();


