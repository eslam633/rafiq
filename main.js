"use strict";
const copy = {
  ar: {
    skip:"تجاوز إلى المحتوى", brandTag:"تطبيق إسلامي للأسرة", navFeatures:"المزايا", navScreens:"من داخل التطبيق", navDownload:"التنزيل", navPrivacy:"الخصوصية", navCta:"نزّل رفيق",
    eyebrow:"رفيق لكل الأعمار · مجاني", heroTitle:"موبايلك…<br><em>بيقرّبك من ربنا؟</em>", heroLead:"خلّي كل يوم فرصة للقرآن، والذكر، والتعلّم. رفيق يجمع محتوى مفيدًا للأسرة في مكان واحد سهل الاستخدام.", heroPrimary:"تحميل أندرويد", heroSecondary:"افتح رفيق للويب", trustFree:"مجاني بالكامل", trustArabic:"عربي وسهل", trustFamily:"محتوى للأسرة", trustWeb:"نسخة ويب", noteTitle:"يومك أقرب", noteBody:"تذكير لطيف ومحتوى مفيد",
    featuresEyebrow:"رفيق للصغار والكبار", featuresTitle:"كل يوم فيه خطوة جميلة", featuresLead:"من ورد القرآن إلى لحظة اللعب والتعلّم مع أطفالك، محتوى يجمع الأسرة على الخير.", featureQuran:"المصحف والتفسير", featureQuranBody:"قراءة عربية مرتبة، تلاوات، وتفسير يساعدك على تدبّر الآيات.", featurePrayer:"الصلاة والأذكار", featurePrayerBody:"مواقيت الصلاة وأذكار اليوم وتذكيرات يمكنك ضبطها.", featureKids:"براعم رفيق", featureKidsBody:"قصص وأسئلة وألعاب تعليمية مختارة للصغار.", featureYouth:"الشباب والبنات", featureYouthBody:"دروس ومحتوى عن الإيمان والأخلاق والعبادة بلغة قريبة.", featureStudents:"رفيق الطالب", featureStudentsBody:"دعاء وتشجيع على طلب العلم وخطوات يومية بسيطة.", featureFamily:"وقت أجمل للأسرة", featureFamilyBody:"مساحة واحدة لمحتوى نافع يناسب الصغار والكبار.",
    screensEyebrow:"واجهة هادئة وسهلة", screensTitle:"رفيق في تفاصيل يومك", screensLead:"لقطات حقيقية من التطبيق: متابعة يومك، ثم القراءة من المصحف بخط واضح وأدوات بسيطة.", screensLink:"استكشف نسخة الويب", homeCaption:"الرئيسية · قرآن وأذكار وعبادات اليوم", quranCaption:"المصحف · قراءة واضحة وأدوات مريحة",
    downloadEyebrow:"التنزيل من المصدر", downloadTitle:"رفيق على أندرويد", downloadLead:"نزّل رفيق مجانًا من رابط الإصدار الرسمي. لا توجد رسوم أو اشتراك.", versionLabel:"الإصدار", betaLabel:"نسخة موقّعة", sizeLabel:"حجم الملف", systemLabel:"النظام", downloadButton:"تحميل التطبيق", downloadStatus:"رابط الإصدار العام عام؛ النسخة تجريبية وليست إصدارًا نهائيًا معتمدًا.", qrTitle:"افتح الموقع على هاتفك", qrBody:"امسح الرمز بكاميرا الهاتف", iosStatus:"نسخة الآيفون قيد التجهيز، وسيُضاف رابط Apple الرسمي عند توفرها.", iosButton:"قريبًا",
    shareEyebrow:"خير يتشارك", shareTitle:"شارك رفيق مع اللي بتحبهم", shareBody:"يمكنك إرسال رابط الموقع مباشرةً لأهلك وأصدقائك.", shareButton:"شارك التطبيق", privacyEyebrow:"أمانك وخصوصيتك", privacyTitle:"اختيارك أولًا", privacyBody:"هذا الموقع لا يطلب إنشاء حساب ولا يحتوي على نموذج يرسل بيانات شخصية. لا تُعرض إحصائيات زيارات أو تنزيلات هنا. يمر تنزيل التطبيق عبر مضيف الإصدار العام، وتخضع الخدمة لسياساته.", privacyMore:"سياسة الخصوصية كاملة", dua:"رفيق — صدقة جارية، لا تنسوا الدعاء للعاملين على التطبيق ولوالدينا وموتانا وموتى المسلمين", footerFree:"مجاني بالكامل · بلا إعلانات", shareDone:"تم نسخ رابط رفيق", shareFail:"انسخ رابط الموقع من شريط العنوان",
    homeShot:"الشاشة الرئيسية لتطبيق رفيق", quranShot:"قارئ القرآن داخل تطبيق رفيق", navAria:"التنقل الرئيسي", heroArtAria:"لقطة من تطبيق رفيق", downloadUnavailable:"التنزيل يُفتح بعد رفع الملف الموقّع والتحقق من الرابط.", downloadAvailableBeta:"رابط الإصدار العام عام؛ النسخة تجريبية وليست إصدارًا نهائيًا معتمدًا.", downloadAvailableApproved:"الملف الموقّع متاح للتنزيل مباشرة دون طلب صلاحية الوصول. قد يعرض هاتفك تنبيهًا للتثبيت من خارج المتجر."
  },
  en: {
    skip:"Skip to content", brandTag:"A family friendly Islamic app", navFeatures:"Features", navScreens:"Inside the app", navDownload:"Download", navPrivacy:"Privacy", navCta:"Get Rafiq",
    eyebrow:"For all ages · Free", heroTitle:"A little closer<br><em>to what matters.</em>", heroLead:"Make room each day for the Quran, remembrance, and learning. Rafiq brings useful family content together in one easy place.", heroPrimary:"Download for Android", heroSecondary:"Open Rafiq Web", trustFree:"Completely free", trustArabic:"Arabic and simple", trustFamily:"For the family", trustWeb:"Web version", noteTitle:"A gentler day", noteBody:"A kind reminder and useful content",
    featuresEyebrow:"For children and adults", featuresTitle:"Small steps make a good day", featuresLead:"From a Quran reading routine to learning and play with your children, Rafiq brings the family together around beneficial content.", featureQuran:"Quran and tafsir", featureQuranBody:"Clear Arabic reading, recitations, and tafsir to help you reflect on the verses.", featurePrayer:"Prayer and adhkar", featurePrayerBody:"Prayer times, daily remembrance, and reminders you can adjust.", featureKids:"Rafiq Kids", featureKidsBody:"Selected stories, quizzes, and learning games for children.", featureYouth:"Youth sections", featureYouthBody:"Lessons about faith, character, and worship in approachable language.", featureStudents:"Rafiq for students", featureStudentsBody:"Duas, encouragement to seek knowledge, and small daily steps.", featureFamily:"More meaningful family time", featureFamilyBody:"One place for beneficial content for children and adults.",
    screensEyebrow:"A calm, simple interface", screensTitle:"Rafiq in your everyday moments", screensLead:"Real app screenshots: keep up with your day, then read the Quran with clear type and simple controls.", screensLink:"Explore the web version", homeCaption:"Home · Quran, adhkar, and daily worship", quranCaption:"Quran reader · Clear text and simple controls",
    downloadEyebrow:"Download from the source", downloadTitle:"Rafiq for Android", downloadLead:"Get Rafiq free of charge from the official release link. No download fees or subscription.", versionLabel:"Version", betaLabel:"Release", sizeLabel:"File size", systemLabel:"System", downloadButton:"Download the app", downloadStatus:"Public release host link; this is a beta build, not a final approved release.", qrTitle:"Open the site on your phone", qrBody:"Scan with your phone camera", iosStatus:"The iPhone version is in preparation. The official Apple link will appear when it is ready.", iosButton:"Coming soon",
    shareEyebrow:"Share something good", shareTitle:"Share Rafiq with someone you care about", shareBody:"Send the site link directly to family and friends.", shareButton:"Share the app", privacyEyebrow:"Safety and privacy", privacyTitle:"Your choice comes first", privacyBody:"This site does not ask you to create an account and has no form that sends personal data. No visit or download statistics are shown here. App downloads go through the public release host and are subject to its policies.", privacyMore:"Full privacy policy", dua:"Rafiq — an ongoing charity. Please remember the people who worked on the app, our parents, and our departed loved ones in your prayers.", footerFree:"Completely free · No ads", shareDone:"Rafiq link copied", shareFail:"Copy the site address from your browser",
    homeShot:"Rafiq app home screen", quranShot:"Quran reader inside the Rafiq app", navAria:"Main navigation", heroArtAria:"Screenshot from the Rafiq app", downloadUnavailable:"The download link is not available right now.", downloadAvailableBeta:"Public release host link; this is a beta build, not a final approved release.", downloadAvailableApproved:"Download the signed release directly. Your phone may show an installation warning for apps outside its store."
  }
};
const switcher = document.getElementById("language-switch");
const toast = document.getElementById("toast");
const siteUrl = window.RAFIQ_RELEASE?.siteUrl || location.href.split("#")[0];
const release = window.RAFIQ_RELEASE || {};
const downloadLink = document.getElementById("android-link");
const downloadStatus = document.getElementById("download-status");
const downloadReady = release.androidApproved === true && /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/releases\/download\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\.apk$/.test(release.androidReleaseUrl || "") && /^[a-f0-9]{64}$/.test(release.androidSha256 || "");
if (downloadReady) {
  downloadLink.href = release.androidReleaseUrl;
  downloadLink.removeAttribute("aria-disabled");
  downloadLink.classList.remove("button-disabled");
  document.getElementById("release-version").textContent = release.version || "—";
  document.getElementById("release-size").textContent = release.fileSize || "—";
} else {
  downloadLink.removeAttribute("href");
  downloadLink.setAttribute("aria-disabled", "true");
  downloadLink.classList.add("button-disabled");
  downloadStatus.textContent = "";
  document.getElementById("release-version").textContent = release.version || "—";
  document.getElementById("release-size").textContent = release.fileSize || "—";
}
function setLanguage(language) {
  const lang = language === "en" ? "en" : "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = lang === "ar" ? "رفيق | خطوة صغيرة إلى الله كل يوم" : "Rafiq | A little closer every day";
  document.querySelector('meta[name="description"]').content = lang === "ar"
    ? "رفيق تطبيق إسلامي مجاني للأسرة: قرآن وأذكار ومحتوى نافع للصغار والكبار."
    : "Rafiq is a free Islamic app for families, with Quran, adhkar, and useful content for all ages.";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = copy[lang][node.dataset.i18n];
    if (value !== undefined) node.innerHTML = value;
  });
  document.querySelectorAll("[data-alt]").forEach((node) => { node.alt = copy[lang][node.dataset.alt]; });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => { node.setAttribute("aria-label", copy[lang][node.dataset.i18nAria]); });
  if (downloadStatus) downloadStatus.textContent = !downloadReady ? copy[lang].downloadUnavailable : copy[lang].downloadAvailableApproved;
  const hash=document.getElementById("release-hash"); if(hash){hash.textContent=downloadReady?release.androidSha256:"";hash.hidden=!downloadReady;}
  switcher.textContent = lang === "ar" ? "EN" : "عربي";
  switcher.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
  try { localStorage.setItem("rafiq-language", lang); } catch {}
}
switcher.addEventListener("click", () => setLanguage(document.documentElement.lang === "ar" ? "en" : "ar"));
document.getElementById("share-button").addEventListener("click", async () => {
  const lang = document.documentElement.lang;
  try {
    if (navigator.share) await navigator.share({ title: "Rafiq | رفيق", text: copy[lang].shareTitle, url: siteUrl });
    else { await navigator.clipboard.writeText(siteUrl); toast.textContent = copy[lang].shareDone; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2600); }
  } catch (error) {
    if (error && error.name === "AbortError") return;
    toast.textContent = copy[lang].shareFail; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2600);
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
let initial = "ar";
try { initial = localStorage.getItem("rafiq-language") || "ar"; } catch {}
setLanguage(initial);
