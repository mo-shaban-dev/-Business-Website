// ContactEmailJS.js

// تهيئة EmailJS
emailjs.init("-qaZo3chq3eQOJ9av");

// ربط الفورم
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // إرسال البيانات عبر EmailJS
  emailjs.sendForm("gmail_innovex_id", "template_7yt4q2c", this).then(
    function () {
      alert("✅ تم الإرسال! راجع بريدك.");
      e.target.reset(); // إعادة تعيين النموذج
    },
    function (error) {
      alert("❌ حصل خطأ أثناء الإرسال.");
      console.error("EmailJS Error:", error);
    }
  );
});
