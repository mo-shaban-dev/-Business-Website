// ملف: js/bookingFormValidation.js
// هذا الموديول يتعامل مع التحقق من صحة نموذج الحجز.
// تم تعديله لاستدعاء وظيفة توليد الملخص بعد النجاح.
function initBookingFormValidation() {
  const $bookingForm = $("#bookingForm");
  const $bookingMessage = $("#bookingMessage");
  const $generateSummaryBtn = $("#generateSummaryBtn");

  // دالة لعرض رسالة خطأ
  function showError(error, message) {
    error.addClass("error");
    error.next(".error-message").text(message).slideDown(200);
  }

  // دالة لإخفاء رسالة خطأ
  function hideError(element) {
    element.removeClass("error");
    element.next(".error-message").text("").slideUp(200);
  }

  // دالة للتحقق من صحة البريد الإلكتروني
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // دالة للتحقق من صحة رقم الهاتف (10-15 رقم)
  function isValidPhone(phone) {
    const phoneRegex = /^[0-9]{10,15}$/;
    return phoneRegex.test(phone);
  }

  $bookingForm.on("submit", function (e) {
    e.preventDefault();
    let isValid = true;

    const $fullName = $("#fullName");
    if ($fullName.val().trim().length < 3) {
      showError($fullName, "الاسم الكامل مطلوب ويجب أن لا يقل عن 3 أحرف.");
      isValid = false;
    } else {
      hideError($fullName);
    }

    const $email = $("#email");
    if ($email.val().trim() === "") {
      showError($email, "البريد الإلكتروني مطلوب.");
      isValid = false;
    } else if (!isValidEmail($email.val().trim())) {
      showError($email, "الرجاء إدخال بريد إلكتروني صالح.");
      isValid = false;
    } else {
      hideError($email);
    }

    const $phone = $("#phone");
    if ($phone.val().trim() === "") {
      showError($phone, "رقم الهاتف مطلوب.");
      isValid = false;
    } else if (!isValidPhone($phone.val().trim())) {
      showError($phone, "الرجاء إدخال رقم هاتف صالح (10-15 رقم).");
      isValid = false;
    } else {
      hideError($phone);
    }

    const $service = $("#service");
    if ($service.val() === "") {
      showError($service, "الرجاء اختيار خدمة.");
      isValid = false;
    } else {
      hideError($service);
    }

    if (isValid) {
      const bookingData = {
        fullName: $fullName.val(),
        email: $email.val(),
        phone: $phone.val(),
        service: $service.val(),
        message: $("#message").val(),
      };

      console.log("بيانات الحجز:", bookingData);

      $bookingMessage
        .slideDown(300)
        .delay(3000)
        .slideUp(300, function () {
          $bookingForm[0].reset();
          $generateSummaryBtn.fadeIn(300);
          window.lastBookingData = bookingData;
        });
    } else {
      $generateSummaryBtn.fadeOut(300);
      $("#projectSummarySection").slideUp(300);
    }
  });

  $("#fullName, #email, #phone, #service").on("input change", function () {
    hideError($(this));
    $("#generateSummaryBtn").fadeOut(300);
    $("#projectSummarySection").slideUp(300);
  });
}
