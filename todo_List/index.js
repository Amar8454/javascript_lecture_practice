const addInput = document.getElementById("inputValue");
const addBtn = document.getElementById("addButton");
const list = document.getElementById("todoList");

addBtn.addEventListener("click", function (e) {
  e.preventDefault();
  const TastText = addInput.value.trim();
  if (TastText === "") {
    alert("Please enter a task!");
    return;
  }

  const creatList = document.createElement("li");
  creatList.innerHTML = `${TastText} <span class="deleteBtn">Delete</span>`;

  list.appendChild(creatList);
  addInput.value = "";

  creatList.querySelector(".deleteBtn").addEventListener("click", () => {
    creatList.remove();
  });
});
