// <!-- بطاقة المشروع 1 -->
//                 <div class="card overflow-hidden">
//                     <img src="https://placehold.co/600x400/e0e0e0/ffffff?text=Project+1" alt="Project 1"
//                         class="w-full h-48 object-cover rounded-t-lg">
//                     <div class="p-4">
//                         <h3 class="text-xl font-semibold mb-2 text-gray-800">مشروع تصميم موقع</h3>
//                         <p class="text-gray-600">تصميم واجهة مستخدم وتجربة مستخدم لموقع تجارة إلكترونية.</p>
//                     </div>
//                 </div>
//                 <!-- بطاقة المشروع 2 -->
//                 <div class="card overflow-hidden">
//                     <img src="https://placehold.co/600x400/e0e0e0/ffffff?text=Project+2" alt="Project 2"
//                         class="w-full h-48 object-cover rounded-t-lg">
//                     <div class="p-4">
//                         <h3 class="text-xl font-semibold mb-2 text-gray-800">تطبيق ويب مخصص</h3>
//                         <p class="text-gray-600">تطوير تطبيق ويب لإدارة المشاريع.</p>
//                     </div>
//                 </div>
//                 <!-- بطاقة المشروع 3 -->
//                 <div class="card overflow-hidden">
//                     <img src="https://placehold.co/600x400/e0e0e0/ffffff?text=Project+3" alt="Project 3"
//                         class="w-full h-48 object-cover rounded-t-lg">
//                     <div class="p-4">
//                         <h3 class="text-xl font-semibold mb-2 text-gray-800">حملة تسويق رقمي</h3>
//                         <p class="text-gray-600">إدارة حملة تسويق رقمي ناجحة عبر وسائل التواصل الاجتماعي.</p>
//                     </div>
//                 </div>
function displayPortfolioItems() {
  const Projects = [
    {
      title: "مشروع تصميم موقع",
      description: "تصميم واجهة مستخدم وتجربة مستخدم لموقع تجارة إلكترونية.",
      imageUrl: "https://placehold.co/600x400/e0e0e0/ffffff?text=Project+1",
      link: "#",
    },
    {
      title: "تطبيق ويب مخصص",
      description: "تطوير تطبيق ويب لإدارة المشاريع.",
      imageUrl: "https://placehold.co/600x400/e0e0e0/ffffff?text=Project+2",
      link: "#",
    },
    {
      title: "حملة تسويق رقمي",
      description: "إدارة حملة تسويق رقمي ناجحة عبر وسائل التواصل الاجتماعي.",
      imageUrl: "https://placehold.co/600x400/e0e0e0/ffffff?text=Project+3",
      link: "#",
    },
  ];
  const container = $("#projects");
  container.empty();
  Projects.forEach((Project) => {
    const item = `
        <div class="card overflow-hidden">
            <img src="${Project.imageUrl}" alt="${Project.title}" class="w-full h-48 object-cover rounded-t-lg">
            <div class="p-4">
                <h3 class="text-xl font-semibold mb-2 text-gray-800">${Project.title}</h3>
                <p class="text-gray-600">${Project.description}</p>
            </div>
        </div>
        `;
    container.append(item);
  });
}
