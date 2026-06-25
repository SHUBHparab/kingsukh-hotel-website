const body = document.body;
const loader = document.getElementById('loader');
const progressBar = document.getElementById('progressBar');
const backTop = document.getElementById('backTop');
const chatToggle = document.getElementById('chatToggle');
const chatbox = document.getElementById('chatbox');
const closeChat = document.getElementById('closeChat');
const chatForm = document.getElementById('chatForm');
const chatMessages = document.getElementById('chatMessages');
const galleryFilters = document.getElementById('galleryFilters');
const galleryItems = document.querySelectorAll('.gallery-item');
const themeToggle = document.getElementById('themeToggle');
const languageToggle = document.getElementById('languageToggle');
const bookingForm = document.getElementById('bookingForm');
const availabilityCalendar = document.getElementById('availabilityCalendar');
const weatherCard = document.getElementById('weatherCard');
const newsletterForm = document.getElementById('newsletterForm');
const tourLaunch = document.getElementById('launchTour');
const i18nElements = document.querySelectorAll('[data-i18n]');
const menuBtn = document.getElementById('menuBtn');
const navbar = document.getElementById('navbar');
const counters = document.querySelectorAll('.counters strong');

let currentLang = 'en';

const translations = {
  hi: {
    brand: 'किंगसुख गेस्ट हाउस',
    navHome: 'होम',
    navRooms: 'कमरे',
    navFacilities: 'सुविधाएँ',
    navGallery: 'गैलरी',
    navContact: 'संपर्क',
    heroEyebrow: 'हिमालयी तलहटी में लक्जरी आवास',
    heroTitle: 'प्रकृति में आराम का अनुभव करें',
    heroText: 'एक प्रीमियम गेस्ट हाउस जो आराम, स्वच्छता और शांत वातावरण प्रदान करता है।',
    heroBook: 'अभी बुक करें',
    heroExplore: 'कमरे देखें',
    heroRooms: 'प्रीमियम कमरे',
    heroSatisfaction: 'अतिथि संतुष्टि',
    heroAttractions: 'निकटस्थ आकर्षण',
    aboutLabel: 'हमारे बारे में',
    aboutTitle: 'जहां पारंपरिक आकर्षण आधुनिक लक्जरी से मिलता है।',
    aboutText: 'सुंदर पहाड़ियों के पास स्थित, किंगसुख गेस्ट हाउस विशेष सेवा और आरामदायक कमरे प्रदान करता है।',
    aboutStatGuests: 'खुश ग्राहक',
    aboutStatRooms: 'शानदार कमरे',
    aboutStatYears: 'सेवा वर्ष',
    roomsLabel: 'प्रमुख कमरे',
    roomsTitle: 'सोचा-समझा स्टाइल के साथ आराम।',
    roomsText: 'हर कमरे में प्राकृतिक सजावट और बेहतरीन सुविधाएं हैं।',
    facilitiesLabel: 'सुविधाएँ',
    facilitiesTitle: 'हर प्रवास में सुविधाओं की सुविधा।',
    galleryLabel: 'गैलरी',
    galleryTitle: 'आपके प्रवास के क्षण।',
    galleryText: 'कमरे, भोजन और बगीचे के क्षण देखें।',
    attractionsLabel: 'पास के आकर्षण',
    attractionsTitle: 'स्थानीय यात्रा की खोज करें।',
    testimonialsLabel: 'प्रशंसापत्र',
    testimonialsTitle: 'अतिथि हमारी मेहमाननवाजी पसंद करते हैं।',
    whyLabel: 'क्यों चुनें हमें',
    whyTitle: 'अविस्मरणीय प्रवास के लिए डिज़ाइन।',
    bookingLabel: 'आज ही बुक करें',
    bookingTitle: 'किंगसुख गेस्ट हाउस में अपना प्रीमियम कमरा आरक्षित करें।',
    bookingText: 'व्यक्तिगत समर्थन, आसान बुकिंग, और शानदार अनुभव प्राप्त करें।',
    bookingButton: 'अब बुक करें',
    contactLabel: 'संपर्क',
    contactTitle: 'अपने प्रवास की योजना बनाने के लिए संपर्क करें।',
    contactText: 'यदि आप कमरा बुक करना चाहते हैं या स्थानीय गाइड चाहते हैं, तो हम आपकी मदद के लिए तैयार हैं।',
    tourLabel: 'वर्चुअल 360° टूर',
    tourTitle: 'हमारे सिग्नेचर रूम को अनुभव करें।',
    tourText: 'बुक करने से पहले पैनोरमिक पूर्वावलोकन देखें।',
    tourCardTitle: 'इमर्सिव रूम टूर',
    tourCardText: '360° का अनुभव लेकर गेस्ट हाउस का आत्मा महसूस करें।',
    tourFeature1: 'पैनोरमिक कमरे का दृश्य',
    tourFeature2: 'आरामदायक लाइटिंग',
    tourFeature3: 'विशेष विवरण और लेआउट',
    tourButton: '360° टूर शुरू करें'
  }
};

i18nElements.forEach((element) => {
  if (!element.dataset.default) {
    element.dataset.default = element.textContent.trim();
  }
});

window.addEventListener('load', () => {
  loader.style.display = 'none';
  revealElements();
  createCalendar();
  fetchWeather();
  animateCounters();
});

window.addEventListener('scroll', () => {
  const scrollPosition = window.scrollY;
  const pageHeight = document.body.scrollHeight - window.innerHeight;
  progressBar.style.width = `${(scrollPosition / pageHeight) * 100}%`;

  if (scrollPosition > 400) {
    backTop.style.opacity = '1';
    backTop.style.visibility = 'visible';
  } else {
    backTop.style.opacity = '0';
    backTop.style.visibility = 'hidden';
  }
});

backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

chatToggle.addEventListener('click', () => chatbox.classList.toggle('hidden'));
closeChat.addEventListener('click', () => chatbox.classList.add('hidden'));

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = chatForm.chat.value.trim();
  if (!message) return;
  appendChat('user', message);
  chatForm.reset();
  setTimeout(() => {
    appendChat('bot', getChatResponse(message));
  }, 800);
});

function appendChat(role, text) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${role}`;
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getChatResponse(message) {
  const lower = message.toLowerCase();
  if (/(book|availability|room|stay)/.test(lower)) return 'Please tell us your dates and room preference, and we will confirm availability instantly.';
  if (/(price|cost|rate)/.test(lower)) return 'Our rates begin at ₹1599 per night, with premium packages available. Which dates are you planning?' ;
  if (/(parking|wifi|restaurant)/.test(lower)) return 'Yes, we offer free WiFi, parking, and a restaurant with local specialties. Do you need airport pickup details too?';
  if (/(location|map|nearby)/.test(lower)) return 'We are located near the hill-view point in Uttarakhand. You can explore nearby trails and local markets within 3 km.';
  return 'Thanks for reaching out! A team member will respond soon with a personalized reply.';
}

galleryFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  galleryFilters.querySelectorAll('.filter-btn').forEach((btn) => btn.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  galleryItems.forEach((item) => {
    const category = item.dataset.category;
    item.style.display = filter === 'all' || category === filter ? 'block' : 'none';
  });
});

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    const fullUrl = item.dataset.full;
    openLightbox(fullUrl);
  });
});

function openLightbox(url) {
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML = `<div class="lightbox-content"><img src="${url}" alt="Gallery image" loading="lazy" /><button class="lightbox-close" aria-label="Close">×</button></div>`;
  document.body.appendChild(overlay);
  overlay.querySelector('.lightbox-close').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) overlay.remove();
  });
}

themeToggle.addEventListener('click', () => {
  const isDark = body.classList.toggle('dark-mode');
  themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
});

languageToggle.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  languageToggle.textContent = currentLang === 'en' ? 'HI' : 'EN';
  updateLanguage();
});

function updateLanguage() {
  i18nElements.forEach((element) => {
    const key = element.dataset.i18n;
    if (currentLang === 'hi' && translations.hi[key]) {
      element.textContent = translations.hi[key];
    } else if (currentLang === 'en') {
      element.textContent = element.getAttribute('data-default') || element.textContent;
    }
  });
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'hi';
}

function createCalendar() {
  const days = 30;
  const today = new Date();
  for (let i = 0; i < days; i += 1) {
    const day = new Date(today);
    day.setDate(today.getDate() + i);
    const button = document.createElement('button');
    button.textContent = day.getDate();
    if (i % 6 === 0 || i % 5 === 0) {
      button.style.opacity = '0.35';
      button.title = 'Booked';
    }
    availabilityCalendar.appendChild(button);
  }
}

function animateCounters() {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      const endValue = parseInt(target.dataset.target, 10);
      let count = 0;
      const step = Math.ceil(endValue / 120);
      const interval = setInterval(() => {
        count += step;
        if (count >= endValue) {
          target.textContent = endValue;
          clearInterval(interval);
          return;
        }
        target.textContent = count;
      }, 20);
      observer.unobserve(target);
    });
  }, { threshold: 0.5 });
  counters.forEach((counter) => counterObserver.observe(counter));
}

async function fetchWeather() {
  try {
    const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=23.3600&longitude=86.8300&current_weather=true&timezone=Asia/Kolkata');
    const result = await response.json();
    const temp = Math.round(result.current_weather.temperature);
    const condition = result.current_weather.weathercode === 0 ? 'Clear skies' : 'Pleasant weather';
    weatherCard.querySelector('.temp').textContent = `${temp}°C`;
    weatherCard.querySelector('.weather-desc').textContent = condition;
  } catch (error) {
    weatherCard.querySelector('.weather-desc').textContent = 'Weather unavailable';
  }
}

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  const name = formData.get('name');
  if (!name) return;
  alert(`Thanks ${name}! We will check availability and contact you shortly.`);
  bookingForm.reset();
});

newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Thank you for subscribing! We will send special offers to your inbox.');
  event.target.reset();
});

document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Message received! We will contact you soon.');
  event.target.reset();
});

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') openLightbox(item.dataset.full);
  });
});

function revealElements() {
  const revealables = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealables.forEach((element) => observer.observe(element));
}

menuBtn.addEventListener('click', () => {
  navbar.classList.toggle('nav-visible');
  navbar.style.display = navbar.style.display === 'flex' ? 'none' : 'flex';
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) {
    navbar.style.display = 'flex';
  }
});
