const ohhhYeah = document.querySelector("#obiously-yes");
const yes = document.querySelector("#yes");
const no = document.querySelector("#no");
const nahhhh = document.querySelector("#hell-nah");
const image = document.querySelector(".bunny-image");
const dynamicMessage = document.getElementById("dynamic-message");
const clickCounter = document.getElementById("click-counter");
 
function showMessage(text, duration = 3000) {
  dynamicMessage.textContent = text;
  dynamicMessage.classList.add('show');
  
  setTimeout(() => {
    dynamicMessage.classList.remove('show');
  }, duration);
}
 

ohhhYeah.addEventListener("click", () => {
  image.src = "/public/bunny-kisses-more.gif";
  showMessage("YAAAY! I knew it! You're the BEST! 😍💖✨", 4000);
});

yes.addEventListener("click", () => {
  image.src = "/public/bunny-kisses.gif";
  showMessage("Awww, that makes me so happy! 💕", 3000);
});

no.addEventListener("click", () => {
  image.src = "/public/bunny-sad.gif";
  showMessage("Oh no... that breaks my heart 💔😢", 3000);
});

nahhhh.addEventListener("click", () => {
  image.src = "/public/angry.webp";
  showMessage("WHAT?! How could you?! 😤💢", 3000);
  
  document.querySelector('.bunny-container').style.animation = 'shakeNo 0.5s ease';
  setTimeout(() => {
    document.querySelector('.bunny-container').style.animation = 'bunnyBounce 2s ease-in-out infinite';
  }, 500);
});
 

 setTimeout(() => {
  showMessage("Welcome! Choose wisely... 💕", 2500);
}, 500);

console.log("💖 Enhanced Love Page Loaded! Press 'L' for a surprise! 💖");

