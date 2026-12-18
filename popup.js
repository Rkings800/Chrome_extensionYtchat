import { getCurrentVideoId } from "./ytFunc.js";

const videoInfoDiv = document.getElementById("video-info");
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

let currentVideoId = null;

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

getCurrentVideoId().then((videoId) => {
  currentVideoId = videoId;

  if (!videoId) {
    videoInfoDiv.textContent = "Open a YouTube video first.";
    sendBtn.disabled = true;
    return;
  }

  videoInfoDiv.textContent = `Video ID: ${videoId}`;
  console.log("Current YouTube Video ID:", videoId);

  chrome.runtime.sendMessage({ type: "INGEST", videoId }, (response) => {
    if (!response?.ok) {
      addMessage("Could not connect to Python server on port 8000.", "assistant");
    }
  });
});

function handleSend() {
  const question = userInput.value.trim();
  if (!question) return;

  if (!currentVideoId) {
    addMessage("Open a YouTube video first.", "assistant");
    return;
  }

  addMessage(question, "user");
  userInput.value = "";
  sendBtn.disabled = true;

  chrome.runtime.sendMessage(
    { type: "CHAT", videoId: currentVideoId, question },
    (response) => {
      sendBtn.disabled = false;
      if (response?.ok) {
        addMessage(response.data.answer, "assistant");
      } else {
        addMessage("Error connecting to Python server.", "assistant");
      }
    }
  );
}

sendBtn.addEventListener("click", handleSend);
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSend();
});
