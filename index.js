const welcomeScreen = document.getElementById("welcomeScreen");
const noteScreen = document.getElementById("notesScreen");
const getStartedBtn = document.getElementById("getStarted");
let welcomeMessage = document.getElementById("welcomeMessage");
let inputUserName = document.getElementById("inputUserName");
const currentDateElement = document.getElementById("currDate");
const addNotes = document.getElementById("addNotes");
const inputTitle = document.getElementById("inputTitle");
const textField = document.getElementById("textField");
const nodeList = document.getElementById("node-list");
const notHide = document.getElementById("notHide");
const hide = document.getElementById("hide");

getStartedBtn.addEventListener("click", () => {
  const username = inputUserName.value.trim();

  if (username === "") {
    alert("please enter your name...");
  } else {
    welcomeScreen.style.display = "none";

    noteScreen.classList.add("active");

    welcomeMessage.textContent = `Hello ,  ${username.toUpperCase()} `;
  }
});

// code for current date

function setCurrentDate() {
  const options = { weekday: "long", month: "long", day: "numeric" };
  const today = new Date().toLocaleDateString("en-US", options);
  currentDateElement.textContent = today;
}

setCurrentDate();

// result come here

addNotes.addEventListener("click", () => {
  const title = inputTitle.value.trim();
  const desc = textField.value.trim();
  desc.className = "description";

  if (title === "" || desc === "") {
    alert("please fill that title and description.");
    return;
  }

  const li = document.createElement("li");

  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "🗑";
  deleteBtn.className = "delete-btn";


  deleteBtn.addEventListener("click", () => {
    li.remove();


  })



  const content = document.createElement("div");
  content.innerHTML = `
    <strong>${title.toUpperCase()}</strong><br>
    ${desc}
  `;

  // li.innerHTML = `<strong>${title.toUpperCase()}</strong> <br /> ${desc}  `;

  function updateEmptyState() {
    if (nodeList.children.length === 0) {
    hide.style.display = "block";
    notHide.style.display = "none";
  } else {
    hide.style.display = "none";
    notHide.style.display = "block";
  }
  }

  // append
  li.appendChild(content);
  li.appendChild(deleteBtn);
  nodeList.appendChild(li);

  updateEmptyState()

  inputTitle.value = "";
  textField.value = "";
});
