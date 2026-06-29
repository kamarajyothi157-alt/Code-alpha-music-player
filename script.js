const songs = [{
        title: "August Diaries",
        artist: "Dharia",
        src: "songs/august-diaries.mp3"
    },
    {
        title: "Cheap Thrills",
        artist: "Sia",
        src: "songs/cheap-thrills.mp3"
    },
    {
        title: "Stay",
        artist: "The Kid LAROI & Justin Bieber",
        src: "songs/stay.mp3"
    },
    {
        title: "Sugar & Brownies",
        artist: "Dharia",
        src: "songs/sugar-brownies.mp3"
    }
];

let currentIndex = 0;
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volumeInput = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

// Load the current song
function loadSong(index) {
    const song = songs[index];
    audio.src = song.src;
    title.textContent = song.title;
    artist.textContent = song.artist;
    updatePlaylist();
}

// Initialize the player
function init() {
    loadSong(currentIndex);
    renderPlaylist();
    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", updateDuration);
    volumeInput.addEventListener("change", changeVolume);
}

// Play or Pause
function playPause() {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸ Pause";
    } else {
        audio.pause();
        playBtn.textContent = "▶ Play";
    }
}

// Next Song
function nextSong() {
    currentIndex = (currentIndex + 1) % songs.length;
    loadSong(currentIndex);
    audio.play();
    playBtn.textContent = "⏸ Pause";
}

// Previous Song
function prevSong() {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex);
    audio.play();
    playBtn.textContent = "⏸ Pause";
}

// Update progress bar
function updateProgress() {
    progress.value = (audio.currentTime / audio.duration) * 100 || 0;
    currentTimeEl.textContent = formatTime(audio.currentTime);
}

// Update duration
function updateDuration() {
    durationEl.textContent = formatTime(audio.duration);
}

// Format time in MM:SS
function formatTime(time) {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// Change volume
function changeVolume() {
    audio.volume = volumeInput.value;
}

// Seek to position
progress.addEventListener("change", function() {
    audio.currentTime = (this.value / 100) * audio.duration;
});

// Render playlist
function renderPlaylist() {
    playlistEl.innerHTML = "";
    songs.forEach((song, index) => {
        const li = document.createElement("li");
        li.textContent = `${song.title} - ${song.artist}`;
        li.onclick = () => playSongFromPlaylist(index);
        playlistEl.appendChild(li);
    });
    updatePlaylist();
}

// Update playlist highlighting
function updatePlaylist() {
    const items = playlistEl.querySelectorAll("li");
    items.forEach((item, index) => {
        item.classList.remove("active-song");
        if (index === currentIndex) {
            item.classList.add("active-song");
        }
    });
}

// Play song from playlist
function playSongFromPlaylist(index) {
    currentIndex = index;
    loadSong(currentIndex);
    audio.play();
    playBtn.textContent = "⏸ Pause";
}

// Auto play next song when current ends
audio.addEventListener("ended", nextSong);

// Initialize player on page load
window.addEventListener("load", init);