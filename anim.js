var audio = document.querySelector("audio");

// Lagu mulai dari detik 51
audio.addEventListener("play", function () {
  audio.currentTime = 51;
}, { once: true });

// Kalau autoplay diblokir browser, lagu jalan saat layar disentuh
document.addEventListener("click", function () {
  if (audio.paused) audio.play();
});
