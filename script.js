let discover = document.getElementById("discover");
let projects = document.getElementById("projects");
let message = document.getElementById("message");
let setting = document.getElementById("setting");
let logout = document.getElementById("logout");

// discover.addEventListener("mouseover", (evt) => {
//   discover.innerHTML += " Discover";
//   discover.style.display = "flex";
//   discover.style.rowGap = "12px";
// });

discover.addEventListener("mouseover", () => {
  discover.innerText = "🔎 Discover";
});

discover.addEventListener("mouseleave", () => {
  discover.innerText = "🔎";
});

projects.addEventListener("mouseover", () => {
  projects.innerText = "🥇 Projects";
});

projects.addEventListener("mouseleave", () => {
  projects.innerText = "🥇";
});

message.addEventListener("mouseover", () => {
  message.innerText += " Message";
});

message.addEventListener("mouseleave", () => {
  message.innerText = "💬";
});

setting.addEventListener("mouseover", () => {
  setting.innerText += " Setting";
});

setting.addEventListener("mouseleave", () => {
  setting.innerText = "⚙";
});

logout.addEventListener("mouseover", () => {
  logout.innerText += " LogOut";
});

logout.addEventListener("mouseleave", () => {
  logout.innerText = "↪";
});

// click effect
let anchors = [discover, projects, message, setting, logout];
anchors.forEach((val) => {
  val.addEventListener("click", () => {
    val.classList.add("clickStyle");
  });
});

anchors.forEach((val) => {
  val.addEventListener("click", () => {
    if (val.innerText == "🔎 Discover") {
      val.innerText = "🔎 Discover";
    } else if (val.innerText == "🥇 Projects") {
      val.innerText = "🥇 Projects";
    } else if (val.innerText == "💬 Message") {
      val.innerText = "💬 Message";
    } else if (val.innerText == "⚙ Setting") {
      val.innerText = "⚙ Setting";
    } else if (val.innerText == "LogOut") {
      val.innerText = "↪ LogOut";
    }
  });
});
