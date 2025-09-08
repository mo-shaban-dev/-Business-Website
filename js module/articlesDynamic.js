{
  /* 
    <!-- بطاقة المقال 1 -->
    <div class="card overflow-hidden">
        <img src="https://placehold.co/600x400/e0e0e0/ffffff?text=Article+1" alt="Article 1"
            class="w-full h-48 object-cover rounded-t-lg">
        <div class="p-4">
            <h3 class="text-xl font-semibold mb-2 text-gray-800">مستقبل تصميم الويب</h3>
            <p class="text-gray-600 text-sm">اكتشف أحدث الاتجاهات في تصميم الويب.</p>
            <a href="#" class="text-blue-600 hover:underline mt-2 inline-block">اقرأ المزيد</a>
        </div>
    </div>
    <!-- بطاقة المقال 2 -->
    <div class="card overflow-hidden">
        <img src="https://placehold.co/600x400/e0e0e0/ffffff?text=Article+2" alt="Article 2"
            class="w-full h-48 object-cover rounded-t-lg">
        <div class="p-4">
            <h3 class="text-xl font-semibold mb-2 text-gray-800">كيفية تحسين أداء الموقع</h3>
            <p class="text-gray-600 text-sm">نصائح لزيادة سرعة موقع الويب الخاص بك.</p>
            <a href="#" class="text-blue-600 hover:underline mt-2 inline-block">اقرأ المزيد</a>
        </div>
    </div>
    <!-- بطاقة المقال 3 -->
    <div class="card overflow-hidden">
        <img src="https://placehold.co/600x400/e0e0e0/ffffff?text=Article+3" alt="Article 3"
            class="w-full h-48 object-cover rounded-t-lg">
        <div class="p-4">
            <h3 class="text-xl font-semibold mb-2 text-gray-800">صعود أدوات No-Code</h3>
            <p class="text-gray-600 text-sm">كيف تغير أدوات No-Code تطوير الويب.</p>
            <a href="#" class="text-blue-600 hover:underline mt-2 inline-block">اقرأ المزيد</a>
        </div>
    </div>
</div>
<a href="#" class="btn-primary inline-block mt-12">عرض المزيد من المقالات</a>
</div> */
}
function displayarticlesItems() {
  const Articles = [
    {
      title: "مستقبل تصميم الويب",
      description: "اكتشف أحدث الاتجاهات في تصميم الويب.",
      imageUrl: "https://placehold.co/600x400/e0e0e0/ffffff?text=Article+1",
      link: "#",
    },
    {
      title: "كيفية تحسين أداء الموقع",
      description: "نصائح لزيادة سرعة موقع الويب الخاص بك.",
      imageUrl: "https://placehold.co/600x400/e0e0e0/ffffff?text=Article+2",
      link: "#",
    },
    {
      title: "صعود أدوات No-Code",
      description: "كيف تغير أدوات No-Code تطوير الويب.",
      imageUrl: "https://placehold.co/600x400/e0e0e0/ffffff?text=Article+3",
      link: "#",
    },
  ];
  const container = $("#articles");
  container.empty();
  Articles.forEach((artical) => {
    let item = `
         <div class="card overflow-hidden">
        <img src="${artical.imageUrl}" alt="Article 1"
            class="w-full h-48 object-cover rounded-t-lg">
        <div class="p-4">
            <h3 class="text-xl font-semibold mb-2 text-gray-800">${artical.title}</h3>
            <p class="text-gray-600 text-sm">${artical.description}</p>
            <a href="${artical.link}" class="text-blue-600 hover:underline mt-2 inline-block">اقرأ المزيد</a>
        </div>
    </div>

        `;
    container.append(item);
  });
}
