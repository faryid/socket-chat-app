var socket = io();

// Simple Interaction: Toggle Active Nav
const navIcons = document.querySelectorAll(".nav-icon");
navIcons.forEach((icon) => {
  icon.addEventListener("click", function () {
    navIcons.forEach((i) => i.classList.remove("active"));
    this.classList.add("active");
  });
});

function toggleElement(selector) {
  const el = document.querySelector(selector);
  
  if (el) {
    const isHidden = window.getComputedStyle(el).display === 'none';
    el.style.display = isHidden ? 'block' : 'none';
  }
}

function getRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

function toTitleCase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function toTimeString(date) {
  return new Date(date)
    .toLocaleString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true, // a.m. p.m.
    })
    .toLowerCase();
}

function renderChatItem(data) {
  const chatList = document.getElementById("chat-list");
  const chatItem = document.createElement("div");
  chatItem.className = "chat-item";

  const avatarWrapper = document.createElement("div");
  avatarWrapper.className = "avatar-wrapper";
  const img = document.createElement("img");
  img.src = "https://i.pravatar.cc/150?u=" + getRandomInt(1000);
  // img.src = data.avatar;
  img.className = "avatar";
  img.alt = "Random avatar from pravatar.cc";

  const statusDot = document.createElement("div");
  statusDot.className = "status-dot";
  avatarWrapper.append(img, statusDot);

  const chatInfo = document.createElement("div");
  chatInfo.className = "chat-info";
  const h3 = document.createElement("h3");
  h3.textContent = toTitleCase(data.name);

  const p = document.createElement("p");
  p.textContent = "Really? That's a great opportunity!";
  chatInfo.append(h3, p);

  const chatMeta = document.createElement("div");
  chatMeta.className = "chat-meta";
  const span = document.createElement("span");
  span.textContent = toTimeString(data.timestamp);
  chatMeta.appendChild(span);

  chatItem.append(avatarWrapper, chatInfo, chatMeta);
  chatList.appendChild(chatItem);

  chatItem.addEventListener("click", () => {
    alert("Chat with " + toTitleCase(data.name));
    console.log("Chat with " + toTitleCase(data.name));
  });
}

function renderChatList(data) {
  const chatList = document.getElementById("chat-list");
  chatList.replaceChildren();
  data
    .filter((user) => user.id !== socket.id)
    .forEach((user) => {
      renderChatItem(user);
    });
}

window.addEventListener("DOMContentLoaded", () => {
  const name = prompt("Please enter your name:");
  if (!name) {
    location.reload();
  } else {
    const timestamp = new Date();

    // renderChatItem({ name, timeString });

    socket.on("connect", function () {
      socket.emit("user-connect", { name, timestamp });
    });
  }
});

socket.on("user-connect", function (data) {
  if (data.length > 1) toggleElement(".status-dot-blue");
  renderChatList(data);
});

socket.on("user-disconnect", function (data) {
  if (data.length == 1) toggleElement(".status-dot-blue");
  renderChatList(data);
});
