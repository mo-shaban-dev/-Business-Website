// ملف: js/backToTop.js
// هذا الموديول يتعامل مع وظائف زر الرجوع للأعلى (إظهار/إخفاء وتمرير).
function initBackToTop() {
  const $backToTopButton = $("#back-to-top");

  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 300) {
      $backToTopButton.fadeIn();
    } else {
      $backToTopButton.fadeOut();
    }
  });

  $backToTopButton.on("click", function () {
    $("html, body").animate(
      {
        scrollTop: 0,
      },
      800
    );
    return false;
  });
}
