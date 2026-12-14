const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan = document.querySelector(".cursor");

const textArray = ["AI engineer, forward deployed", "LLM agents -> production", "Product Engineer, AI @ Tipsoi", "Founder, BlankFrame Technologies"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < textArray[textArrayIndex].length) {
    if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } 
  else {
    cursorSpan.classList.remove("typing");
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } 
  else {
    cursorSpan.classList.remove("typing");
    textArrayIndex++;
    if(textArrayIndex >= textArray.length) textArrayIndex = 0;
    setTimeout(type, typingDelay + 1100);
  }
}

document.addEventListener("DOMContentLoaded", function() { 
  if(textArray.length) setTimeout(type, newTextDelay + 250);
});

// Mobile menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    if(navLinks.classList.contains('active')){
      hamburger.textContent = '✕';
    } else {
      hamburger.textContent = '☰';
    }
  });
}

// Close mobile menu when clicking a link
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    if (hamburger) {
      hamburger.textContent = '☰';
    }
  });
});

// Products popup: show once after a short delay; remembered per browser
const popup = document.getElementById('products-popup');
let popupSeen = false;
try { popupSeen = localStorage.getItem('products-popup-seen') === '1'; } catch (e) {}
const closePopup = () => {
  popup.hidden = true;
  try { localStorage.setItem('products-popup-seen', '1'); } catch (e) {}
};
if (popup && !popupSeen) {
  setTimeout(() => { popup.hidden = false; }, 3000);
  document.getElementById('popup-dismiss').addEventListener('click', closePopup);
  popup.querySelector('.primary').addEventListener('click', closePopup);
}
