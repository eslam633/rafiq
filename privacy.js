"use strict";
const policyText = {
  ar: {
    brandTag:"تطبيق إسلامي للأسرة", back:"العودة إلى الموقع", eyebrow:"الخصوصية والأذونات", title:"سياسة الخصوصية", updated:"معلومات واضحة عن الموقع والتنزيل والتطبيق.",
    siteTitle:"الموقع", siteBody:"لا يطلب هذا الموقع إنشاء حساب، ولا يحتوي هذا الإصدار على نموذج يرسل تقييمات أو اقتراحات. لا يعرض عداد زيارات أو تنزيلات. يُستضاف الموقع عبر Google Apps Script، وقد تعالج Google بيانات التشغيل المعتادة وفق سياساتها.",
    downloadTitle:"تنزيل التطبيق", downloadBody:"ملف Android الحالي هو الإصدار التجريبي 2.5.2 بحجم 97.43 MB، ويُفتح عبر مضيف الإصدار العام. تتولى Google معالجة طلب عرض الملف أو تنزيله وفق سياسات Google وخيارات المشاركة الخاصة بالملف.",
    appTitle:"تطبيق رفيق وأذوناته", appBody:"قد يستخدم التطبيق الإنترنت لتحميل المحتوى، والإشعارات للتذكيرات، والموقع لحساب مواقيت الصلاة عند تفعيل ذلك. ميزة الحماية المرئية اختيارية وقد تطلب إذن مشاركة الشاشة من Android عند تشغيلها. يمكنك رفض الأذونات أو إيقافها من إعدادات الجهاز؛ وقد تتوقف الميزة المرتبطة بها.",
    childrenTitle:"الأطفال والبيانات الشخصية", childrenBody:"لا تدخل بيانات شخصية أو معلومات أطفال في أي تعليق أو مشاركة. يُنصح بإشراف ولي الأمر على استخدام الأطفال. لا يطلب الموقع بيانات شخصية للتنزيل.",
    feedbackTitle:"التقييمات والاقتراحات", feedbackBody:"لا يستقبل هذا الإصدار تقييمات أو بلاغات من خلال الصفحة، ولا يحفظها. إذا أضيف نموذج لاحقًا، فستوضح الصفحة البيانات المطلوبة وطريقة استخدامها قبل الإرسال.",
    note:"قد تتغير هذه السياسة إذا تغيرت وظائف الموقع أو التطبيق. سنحدّث هذه الصفحة عند إجراء تغيير جوهري.", dua:"رفيق — صدقة جارية، لا تنسوا الدعاء للعاملين على التطبيق ولوالدينا وموتانا وموتى المسلمين"
  },
  en: {
    brandTag:"A family friendly Islamic app", back:"Back to the site", eyebrow:"Privacy and permissions", title:"Privacy policy", updated:"Clear information about the site, downloads, and app.",
    siteTitle:"Website", siteBody:"This site does not ask you to create an account. This version has no form that sends ratings or suggestions, and it displays no visit or download counter. The site is hosted through Google Apps Script; Google may process standard service data under its policies.",
    downloadTitle:"App downloads", downloadBody:"The current Android file is beta version 2.5.2, 97.43 MB, and opens through release host. Google processes file viewing and download requests under its policies and the file's sharing settings.",
    appTitle:"Rafiq app and permissions", appBody:"The app may use internet access to load content, notifications for reminders, and location to calculate prayer times when enabled. Optional visual protection may request Android screen sharing permission when turned on. You can refuse or revoke permissions in device settings; related features may then stop working.",
    childrenTitle:"Children and personal information", childrenBody:"Do not include personal or children's information in comments or shares. Parental supervision is recommended for children's use. The website does not ask for personal information to download the app.",
    feedbackTitle:"Ratings and suggestions", feedbackBody:"This version does not receive or save ratings or reports through the page. If a form is added later, the page will explain what it asks for and how the information is used before submission.",
    note:"This policy may change if the site or app features change. We will update this page after a material change.", dua:"Rafiq — an ongoing charity. Please remember the people who worked on the app, our parents, and our departed loved ones in your prayers."
  }
};
const switcher = document.getElementById("language-switch");
function setLanguage(lang) {
  const language = lang === "en" ? "en" : "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = language === "ar" ? "سياسة الخصوصية | رفيق" : "Privacy Policy | Rafiq";
  document.querySelectorAll("[data-i18n]").forEach((node) => { node.textContent = policyText[language][node.dataset.i18n] || ""; });
  switcher.textContent = language === "ar" ? "EN" : "عربي";
  switcher.setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
  try { localStorage.setItem("rafiq-language", language); } catch {}
}
let lang = "ar";
try { lang = localStorage.getItem("rafiq-language") || "ar"; } catch {}
setLanguage(lang);
switcher.addEventListener("click", () => setLanguage(document.documentElement.lang === "ar" ? "en" : "ar"));
