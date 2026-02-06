function showLove() {
  const card = document.getElementById("card");
  card.innerHTML = `
    <h1>LUV U ❤️</h1>
    <p>
      Thank you for being my happiness 🌸<br>
      You mean everything to me 💖
    </p>
    <button onclick="location.reload()">Again 😘</button>
  `;
}

function showSorry() {
  alert("I'm really really sorry 🥹💔");
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}

setInterval(createHeart, 400);