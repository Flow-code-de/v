// Loading Screen
window.addEventListener('load', function() {
  const loader = document.querySelector('.loader-wrapper');
  loader.style.opacity = '0';
  setTimeout(() => {
    loader.style.display = 'none';
  }, 500);
});

// Theme Toggle
document.querySelector('.theme-toggle').addEventListener('click', function() {
  const currentTheme = document.body.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  document.body.setAttribute("data-theme", newTheme);
  
  // Save theme preference to localStorage
  localStorage.setItem("theme", newTheme);
  
  // Update icon
  const themeIcon = document.querySelector('.theme-toggle i');
  themeIcon.className = newTheme === "dark" ? "fas fa-sun" : "fas fa-moon";
});

// Check for saved theme preference
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.body.setAttribute("data-theme", savedTheme);
  const themeIcon = document.querySelector('.theme-toggle i');
  themeIcon.className = savedTheme === "dark" ? "fas fa-sun" : "fas fa-moon";
}

// Language Toggle
const langToggle = document.querySelector('.lang-toggle');
langToggle.addEventListener('click', function() {
  const currentLang = document.body.getAttribute("data-lang");
  const newLang = currentLang === "en" ? "ar" : "en";
  document.body.setAttribute("data-lang", newLang);
  
  // Save language preference to localStorage
  localStorage.setItem("lang", newLang);
  
  // Update language text
  const langText = document.querySelector('.lang-toggle span');
  langText.textContent = newLang === "ar" ? "EN" : "AR";
  
  // Toggle RTL for Arabic
  document.body.style.direction = newLang === "ar" ? "rtl" : "ltr";
  
  // Update all translatable elements
  updateTexts(newLang);
});

// Check for saved language preference
const savedLang = localStorage.getItem("lang");
if (savedLang) {
  document.body.setAttribute("data-lang", savedLang);
  const langText = document.querySelector('.lang-toggle span');
  langText.textContent = savedLang === "ar" ? "EN" : "AR";
  document.body.style.direction = savedLang === "ar" ? "rtl" : "ltr";
  updateTexts(savedLang);
}

// Translation texts
const translations = {
  en: {
    home: "Home",
    services: "Services",
    official_account: "Official Account",
    projects: "Projects",
    lang: "EN",
    hello: "Hello, I am <br><span style='color: var(--highlight);'>Flow</span>",
    title: "Programmer | Content Creator",
    view_work: "View my work",
    web_dev: "Web Development",
    web_desc: "I create modern, responsive websites with clean code and great user experience for any device.",
    game_dev: "Game Development",
    game_desc: "Design and development of fun, interactive games for various platforms with engaging gameplay.",
    content_creation: "Content Creation",
    content_desc: "Educational and entertaining content about programming, technology and creative projects.",
    official_accounts: "Official Accounts",
    channel1_desc: "Subscribe for the latest content about programming and technology!",
    channel2_desc: "Tutorials and coding tips for beginners and advanced developers.",
    my_projects: "My Projects & Games",
    zombie_desc: "A comble survival game made by Yassine Flow. Fight zombies and survive as long as you can!",
    geometry_desc: "A challenging geometry-based platformer game by Yassine Flow. Test your reflexes!",
    knowledge_desc: "A fun and educational quiz game by Yassine Flow. Test your knowledge!",
    play_now: "Play Now",
    visit_channel: "Visit Channel",
    footer_text: "This website made by Flow. All rights reserved."
  },
  ar: {
    home: "الرئيسية",
    services: "الخدمات",
    official_account: "الحسابات الرسمية",
    projects: "المشاريع",
    lang: "AR",
    hello: "مرحباً، أنا <br><span style='color: var(--highlight);'>فلو</span>",
    title: "مبرمج | صانع محتوى",
    view_work: "عرض أعمالي",
    web_dev: "تطوير الويب",
    web_desc: "أقوم بإنشاء مواقع ويب حديثة وسريعة الاستجابة مع تجربة مستخدم رائعة لأي جهاز.",
    game_dev: "تطوير الألعاب",
    game_desc: "تصميم وتطوير ألعاب ممتعة وتفاعلية لمنصات مختلفة مع طريقة لعب جذابة.",
    content_creation: "صناعة المحتوى",
    content_desc: "محتوى تعليمي وترفيهي عن البرمجة والتكنولوجيا والمشاريع الإبداعية.",
    official_accounts: "الحسابات الرسمية",
    channel1_desc: "اشترك للحصول على أحدث المحتويات حول البرمجة والتكنولوجيا!",
    channel2_desc: "دروس ونصائح برمجية للمبتدئين والمطورين المتقدمين.",
    my_projects: "مشاريعي وألعابي",
    zombie_desc: "لعبة بقاء ممتعة من صنع ياسين فلو. حارب الزومبي وابقَ على قيد الحياة لأطول فترة ممكنة!",
    geometry_desc: "لعبة منصات تحدي تعتمد على الأشكال الهندسية من صنع ياسين فلو. اختبر ردود أفعالك!",
    knowledge_desc: "لعبة مسابقة ممتعة وتعليمية من صنع ياسين فلو. اختبر معلوماتك!",
    play_now: "العب الآن",
    visit_channel: "زيارة القناة",
    footer_text: "هذا الموقع من صنع فلو. جميع الحقوق محفوظة."
  }
};

// Update all texts based on selected language
function updateTexts(lang) {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.value = translations[lang][key];
      } else {
        element.innerHTML = translations[lang][key];
      }
    }
  });
}

// Back to Top Button
const backToTopButton = document.querySelector('.back-to-top');
window.addEventListener('scroll', function() {
  if (window.pageYOffset > 300) {
    backToTopButton.classList.add('active');
  } else {
    backToTopButton.classList.remove('active');
  }
});

backToTopButton.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll('.navigation a');
const menuToggle = document.getElementById('menu-toggle');
    
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      menuToggle.checked = false;
    }
  });
});

// Update copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Animation on scroll
const animateOnScroll = function() {
  const elements = document.querySelectorAll('.card, .official-account-card, .project-card, .main-image-container, .title, .services-header');
  
  elements.forEach(element => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (elementPosition < screenPosition) {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }
  });
};

// Set initial state for animation
window.addEventListener('DOMContentLoaded', function() {
  const elements = document.querySelectorAll('.card, .official-account-card, .project-card, .main-image-container, .title, .services-header');
  elements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  
  // Trigger animation after a short delay
  setTimeout(animateOnScroll, 100);
});

window.addEventListener('scroll', animateOnScroll);