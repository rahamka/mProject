let discover = document.getElementById("discover");
let projects = document.getElementById("projects");
let message = document.getElementById("message");
let setting = document.getElementById("setting");
let logout = document.getElementById("logout");

discover.onmouseover(() => {});

projects.onmouseover(() => {
  discover.innerText += "Projects";
});

message.onmouseover(() => {
  message.innerText += "Message";
});

setting.onmouseover(() => {
  setting.innerText += "Setting";
});

logout.onmouseover(() => {
  logout.innerText += "Logout";
});
