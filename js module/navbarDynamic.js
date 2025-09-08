// ملف: js/navbarDynamic.js
// هذا الموديول يتعامل مع التغييرات الديناميكية في شريط التنقل عند التمرير.
function initNavbarDynamic() {
  $(window).on("scroll", function () {
    const $navbar = $("nav");
    if ($(this).scrollTop() > 50) {
      $navbar.css("background-color", "#ffffff");
      $navbar.css("box-shadow", "0 2px 4px rgba(0,0,0,0.1)");
    } else {
      $navbar.css("background-color", "#ffffff");
      $navbar.css("box-shadow", "0 2px 4px rgba(0,0,0,0.05)");
    }
  });
}
