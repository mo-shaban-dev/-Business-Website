

// ملف: js/mobileMenu.js
// هذا الموديول يتعامل مع وظائف قائمة الجوال (اللوحة الجانبية).
function initMobileMenu() {
  const $mobileMenuButton = $("#mobile-menu-button");
  const $mobileMenuPanel = $("#mobile-menu-panel");
  const $mobileMenuOverlay = $("#mobile-menu-overlay");
  const $mobileMenuClose = $("#mobile-menu-close");

  $mobileMenuButton.on("click", function () {
    $mobileMenuPanel.addClass("open");
    $mobileMenuOverlay.fadeIn(300);
  });

  $mobileMenuClose.on("click", function () {
    $mobileMenuPanel.removeClass("open");
    $mobileMenuOverlay.fadeOut(300);
  });

  $mobileMenuOverlay.on("click", function () {
    $mobileMenuPanel.removeClass("open");
    $mobileMenuOverlay.fadeOut(300);
  });

  $("#mobile-menu-panel .nav-link").on("click", function () {
    $mobileMenuPanel.removeClass("open");
    $mobileMenuOverlay.fadeOut(300);
  });
}
