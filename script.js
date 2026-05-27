document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");

  const themeKey = "theme";
  const langKey = "lang";

  const dict = {
    fa: {
      navAbout: "درباره من",
      navSkills: "مهارت‌ها",
      navServices: "خدمات",
      navContact: "تماس با ما",

      heroTitle: "Parsa Sazavarian",
      heroSubtitle: "طراحی وب، تولید تصویر و ساخت تجربه‌های دیجیتال جذاب",

      aboutTitle: "درباره من",
      aboutText1: "سلام! من پارسا سزاواریان هستم و به طراحی و ساخت چیزهای خلاقانه توی دنیای دیجیتال خیلی علاقه دارم. بیشتر وقتم بین طراحی سایت، ساخت تصویر، و کارهای مربوط به اپلیکیشن می‌گذره.",
      aboutText2: "تا اینجا تجربه‌ی کار با پایتون، C#، یادگیری ماشین، طراحی وب، طراحی تصویر و طراحی اپلیکیشن رو داشتم و همیشه سعی کردم هر پروژه‌ای که انجام می‌دم هم خوش‌ظاهر باشه هم کاربردی.",
      aboutText3: "اگه دنبال کسی هستی که ایده‌ات رو به یه خروجی تمیز، حرفه‌ای و خلاقانه تبدیل کنه، من در خدمتم.",

      skillsTitle: "مهارت‌ها",

      servicesTitle: "خدمات",
      service1Title: "تولید تصویر",
      service1Text: "ساخت تصاویر خلاقانه، شخصی‌سازی‌شده و متناسب با نیاز پروژه.",
      service2Title: "تولید وب",
      service2Text: "طراحی و پیاده‌سازی سایت‌های مدرن، واکنش‌گرا و حرفه‌ای.",
      service3Title: "تولید اپلیکیشن",
      service3Text: "طراحی رابط و ساخت اپلیکیشن‌های کاربردی و تمیز.",

      contactTitle: "تماس با ما",
      phoneTitle: "شماره تماس",
      formTitle: "فرم ثبت‌نام",
      nameLabel: "نام",
      emailLabel: "ایمیل",
      taskLabel: "کاری که می‌خواهند انجام شود",
      submitBtn: "ارسال"
    },
    en: {
      navAbout: "About",
      navSkills: "Skills",
      navServices: "Services",
      navContact: "Contact",

      heroTitle: "Parsa Sazavarian",
      heroSubtitle: "Web design, image generation, and creating engaging digital experiences",

      aboutTitle: "About Me",
      aboutText1: "Hi! I'm Parsa Sazavarian, and I really enjoy designing and building creative things in the digital world. Most of my time is spent on web design, image creation, and app-related work.",
      aboutText2: "So far, I’ve worked with Python, C#, machine learning, web design, illustration, and app design, and I always try to make every project both beautiful and practical.",
      aboutText3: "If you're looking for someone who can turn your idea into a clean, professional, and creative result, I’m here to help.",

      skillsTitle: "Skills",

      servicesTitle: "Services",
      service1Title: "Image Generation",
      service1Text: "Creating creative, personalized images tailored to the project’s needs.",
      service2Title: "Web Production",
      service2Text: "Designing and building modern, responsive, and professional websites.",
      service3Title: "App Production",
      service3Text: "Designing UI and building useful, clean applications.",

      contactTitle: "Contact",
      phoneTitle: "Phone Number",
      formTitle: "Registration Form",
      nameLabel: "Name",
      emailLabel: "Email",
      taskLabel: "What they want done",
      submitBtn: "Send"
    }
  };

  function applyTheme(theme) {
    body.setAttribute("data-theme", theme);
    localStorage.setItem(themeKey, theme);
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    localStorage.setItem(langKey, lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[lang][key] !== undefined) {
        el.textContent = dict[lang][key];
      }
    });

    langToggle.textContent = lang === "fa" ? "EN" : "FA";
  }

  // Load saved theme/lang
  const savedTheme = localStorage.getItem(themeKey) || "dark";
  const savedLang = localStorage.getItem(langKey) || "fa";

  applyTheme(savedTheme);
  applyLanguage(savedLang);

  // Events
  themeToggle.addEventListener("click", () => {
    const current = body.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  langToggle.addEventListener("click", () => {
    const current = localStorage.getItem(langKey) || "fa";
    applyLanguage(current === "fa" ? "en" : "fa");
  });

  // Prevent form reload
  const form = document.querySelector(".contact-form form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("اطلاعات شما ثبت شد.");
    });
  }
});
