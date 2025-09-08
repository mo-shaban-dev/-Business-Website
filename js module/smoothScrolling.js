// ملف: js/smoothScrolling.js
// هذا الموديول يتعامل مع وظيفة التمرير السلس عند النقر على روابط التنقل.
function initSmoothScrolling() {
  $(".nav-link").on("click", function (e) {
    e.preventDefault();
    const targetId = $(this).attr("href");
    const $targetSection = $(targetId);

    if ($targetSection.length) {
      $("html, body").animate(
        {
          scrollTop: $targetSection.offset().top - $("nav").outerHeight(),
        },
        800
      );
    }
  });
}
