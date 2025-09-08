// // ملف: js/projectSummaryGenerator.js
// // هذا الموديول يتعامل مع استدعاء Gemini API لتوليد ملخص المشروع.
// function initProjectSummaryGenerator() {
//   const $generateSummaryBtn = $("#generateSummaryBtn");
//   const $projectSummarySection = $("#projectSummarySection");
//   const $projectSummaryContent = $("#projectSummaryContent");
//   const $loadingIndicator = $("#loadingIndicator");

//   $generateSummaryBtn.on("click", async function () {
//     if (!window.lastBookingData) {
//       console.error("لا توجد بيانات حجز سابقة لتوليد الملخص.");
//       return;
//     }

//     const service = window.lastBookingData.service;
//     const message = window.lastBookingData.message;

//     $projectSummarySection.slideUp(300);
//     $loadingIndicator.fadeIn(300);
//     $generateSummaryBtn.prop("disabled", true);

//     try {
//       let chatHistory = [];
//       const prompt = `أنت مستشار مشاريع لوكالة رقمية متخصصة في الحلول الرقمية. بناءً على طلب حجز خدمة '${service}' والرسالة التالية: '${message}'، قم بإنشاء ملخص موجز لمشروع مقترح. يجب أن يتضمن الملخص الأهداف الرئيسية للمشروع، والمهام الأولية المحتملة، وسؤالين أو ثلاثة أسئلة افتتاحية يمكن طرحها على العميل لفهم احتياجاته بشكل أفضل. اجعل الرد باللغة العربية، وقم بتنسيق الأهداف والمهام والأسئلة كنقاط (list items) إذا أمكن.`;

//       chatHistory.push({ role: "user", parts: [{ text: prompt }] });
//       const payload = { contents: chatHistory };
//       const apiKey = "";
//       const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

//       const response = await fetch(apiUrl, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const result = await response.json();

//       if (
//         result.candidates &&
//         result.candidates.length > 0 &&
//         result.candidates[0].content &&
//         result.candidates[0].content.parts &&
//         result.candidates[0].content.parts.length > 0
//       ) {
//         const text = result.candidates[0].content.parts[0].text;
//         $projectSummaryContent.html(text.replace(/\n/g, "<br>"));
//         $projectSummarySection.slideDown(500);
//       } else {
//         $projectSummaryContent.html(
//           '<p class="text-red-600">عذرًا، لم نتمكن من إنشاء ملخص مشروع. الرجاء المحاولة مرة أخرى.</p>'
//         );
//         $projectSummarySection.slideDown(500);
//         console.error("هيكل استجابة Gemini API غير متوقع أو المحتوى مفقود.");
//       }
//     } catch (error) {
//       $projectSummaryContent.html(
//         '<p class="text-red-600">حدث خطأ أثناء إنشاء الملخص: ' +
//           error.message +
//           "</p>"
//       );
//       $projectSummarySection.slideDown(500);
//       console.error("خطأ في استدعاء Gemini API:", error);
//     } finally {
//       $loadingIndicator.fadeOut(300);
//       $generateSummaryBtn.prop("disabled", false);
//     }
//   });
// }
