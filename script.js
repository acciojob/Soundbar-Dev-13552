//your JS code here. If required.
// List of available sounds (must exist in /sounds folder)
const sounds = ["clap", "kick", "snare", "tom"];

const buttonsContainer = document.getElementById("buttons");

// Create a button for each sound
sounds.forEach((sound) => {
  const btn = document.createElement("button");
  btn.classList.add("btn");
  btn.textContent = sound;

  btn.addEventListener("click", () => {
    stopSounds();
    const audio = new Audio(`sounds/${sound}.mp3`);
    audio.play();
    btn.dataset.playing = true;
  });

  buttonsContainer.appendChild(btn);
});

// Add Stop button
const stopBtn = document.createElement("button");
stopBtn.classList.add("stop");
stopBtn.textContent = "Stop";

stopBtn.addEventListener("click", stopSounds);
buttonsContainer.appendChild(stopBtn);

// Function to stop all sounds
function stopSounds() {
  // Pause all currently playing audio elements
  const audios = document.querySelectorAll("audio");
  audios.forEach(audio => {
    audio.pause();
    audio.currentTime = 0;
  });
}
