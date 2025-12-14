// ============================================
// EduLinkUp AR Live Session (Offline AI Demo)
// ============================================

// UI Elements
const mentorVideo = document.getElementById("mentorVideo");
const studentVideo = document.getElementById("studentVideo");

const startBtn = document.getElementById("startBtn");
const muteBtn = document.getElementById("muteBtn");
const endBtn = document.getElementById("endBtn");
const translateBtn = document.getElementById("translateBtn");

const speakerBtn = document.getElementById("speakerBtn");
const chatBtn = document.getElementById("chatBtn");
const arBtn = document.getElementById("arBtn");

const subtitleOverlay = document.getElementById("subtitleOverlay");

// --------------------
// Mentor Video Setup
// --------------------
mentorVideo.src = "mentor_sample.mp4"; // place video in same folder
mentorVideo.autoplay = true;
mentorVideo.loop = true;
mentorVideo.controls = true;
mentorVideo.muted = false;

// --------------------
// Media States
// --------------------
let stream = null;
let micMuted = false;
let speakerMuted = false;

// --------------------
// Start Student Webcam
// --------------------
startBtn.addEventListener("click", async () => {
    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });
        studentVideo.srcObject = stream;
    } catch (err) {
        alert("Camera or microphone access denied.");
        console.error(err);
    }
});

// --------------------
// Mic Mute / Unmute (Student)
// --------------------
muteBtn.addEventListener("click", () => {
    if (!stream) return;

    micMuted = !micMuted;
    stream.getAudioTracks()[0].enabled = !micMuted;

    muteBtn.innerHTML = micMuted
        ? '<i class="fas fa-microphone-slash"></i>'
        : '<i class="fas fa-microphone"></i>';
});

// --------------------
// Speaker Mute / Unmute (Mentor Audio)
// --------------------
speakerBtn.addEventListener("click", () => {
    speakerMuted = !speakerMuted;
    mentorVideo.muted = speakerMuted;

    speakerBtn.innerHTML = speakerMuted
        ? '<i class="fas fa-volume-mute"></i>'
        : '<i class="fas fa-volume-up"></i>';
});

// --------------------
// End Session
// --------------------
endBtn.addEventListener("click", () => {
    if (!stream) return;

    stream.getTracks().forEach(track => track.stop());
    studentVideo.srcObject = null;

    micMuted = false;
    speakerMuted = false;

    muteBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    speakerBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
});

// ============================================
// Offline AI Translation (Demo AI)
// ============================================

// Simple dictionary-based AI translation (EN → ES)
const dictionary = {
    "hello": "hola",
    "welcome": "bienvenido",
    "to": "a",
    "edu": "edu",
    "ar": "ra",
    "session": "sesión",
    "today": "hoy",
    "we": "nosotros",
    "will": "vamos a",
    "learn": "aprender",
    "about": "sobre"
};

function aiTranslate(text) {
    return text.split(" ").map(word => {
        const clean = word.toLowerCase().replace(/[^a-z]/g, "");
        return dictionary[clean] || word;
    }).join(" ");
}

// Simulated mentor speech
const mentorSpeech =
    "Hello welcome to the Edu AR session today we will learn about AR";

// --------------------
// Translate Button
// --------------------
translateBtn.addEventListener("click", () => {
    subtitleOverlay.textContent = "Translating...";

    setTimeout(() => {
        const translatedText = aiTranslate(mentorSpeech);
        subtitleOverlay.textContent = translatedText;
    }, 500);
});

// --------------------
// Placeholder Buttons (No Action)
// --------------------
chatBtn.addEventListener("click", () => {
    alert("Chat feature (prototype placeholder)");
});

arBtn.addEventListener("click", () => {
    alert("AR overlay feature (prototype placeholder)");
});
