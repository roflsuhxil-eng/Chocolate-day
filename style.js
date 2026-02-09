// 🔴 YAHAN USKA NAAM CHANGE KARO
const girlName = "Princess 💖";
document.getElementById("name").innerText = "For " + girlName;

const messages = [
  "Tum chocolate se bhi zyada sweet ho 🍫💕",
  "Tumhari smile meri favorite hai 😊",
  "Chocolate khatam ho sakti hai, tum nahi ❤️",
  "Tum ho isliye har din special hai 💝",
  "Ek chocolate meri taraf se 😌🍫",
  "Tum ho to life me sweetness hi sweetness hai 💕"
];

let index = 0;
function nextMessage() {
  index = (index + 1) % messages.length;
  document.getElementById("message").innerText = messages[index];
}
setInterval(nextMessage, 5000);

// 💗 Heart Rain Animation
const heartContainer = document.querySelector(".heart-rain");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💗";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animationDuration = (3 + Math.random() * 3) + "s";

  heartContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 300);
