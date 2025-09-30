// Navbar scroll effekti
window.addEventListener("scroll", function() {
  let navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0,0,0,0.9)";
  } else {
    navbar.style.background = "rgba(0,0,0,0.6)";
  }
});

// Typing effect
const typingElement = document.getElementById("typing");
const texts = ["Salom! 👋", "Men Full Stack Dasturchiman 🚀", "Portfolio Saytimga Xush Kelibsiz!"];
let i = 0, j = 0, currentText = "", isDeleting = false;

function typeEffect() {
  currentText = texts[i];
  typingElement.textContent = currentText.substring(0, j);

  if (!isDeleting && j < currentText.length) {
    j++;
    setTimeout(typeEffect, 150);
  } else if (isDeleting && j > 0) {
    j--;
    setTimeout(typeEffect, 100);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      i = (i + 1) % texts.length;
    }
    setTimeout(typeEffect, 1000);
  }
}
typeEffect();

// Scroll animation
const scrollElements = document.querySelectorAll(".scroll-anim");
window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.85;
  scrollElements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add("show");
    }
  });
});

// Kontakt form
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let formMessage = document.getElementById("formMessage");

  if (name && email && message) {
    formMessage.textContent = "✅ Xabaringiz muvaffaqiyatli jo‘natildi!";
    formMessage.style.color = "#00ffcc";
    this.reset();
  } else {
    formMessage.textContent = "❌ Iltimos, barcha maydonlarni to‘ldiring!";
    formMessage.style.color = "red";
  }
});

// Dark/Light Mode toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  if (document.body.classList.contains("light")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
});
const BOT_TOKEN = "8260452861:AAFz9KguxHaxuFwN3rhphPoyxqu_vw6J5Ns";  
const CHAT_ID = "7972843834";  // to'g'ri CHAT_ID
const TELEGRAM_API = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let formMessage = document.getElementById("formMessage");

  if (name && email && message) {
    let text = `📩 Yangi xabar!\n\n👤 Ism: ${name}\n📧 Email: ${email}\n💬 Xabar: ${message}`;

    fetch(TELEGRAM_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text: text })
    })
    .then(res => res.json())
    .then(data => {
      if (data.ok) {
        formMessage.textContent = "✅ Xabaringiz jo‘natildi!";
        formMessage.style.color = "lime";
        this.reset();
      } else {
        formMessage.textContent = "❌ Botga yuborishda xato!";
        formMessage.style.color = "red";
        console.error("Telegram javobi:", data);
      }
    })
    .catch(err => {
      formMessage.textContent = "❌ Internet yoki bot muammosi!";
      formMessage.style.color = "red";
      console.error("Xato:", err);
    });
  } else {
    formMessage.textContent = "❌ Iltimos, barcha maydonlarni to‘ldiring!";
    formMessage.style.color = "red";
  }
});
