const todo = JSON.parse(localStorage.getItem("todo")) || [];

const today_div = document.querySelector("#today");
const future_div = document.querySelector("#future");
const completed_div = document.querySelector("#completed");

const btn = document.querySelector("#addbtn");
const main = document.querySelector("#main");

function save() {
  localStorage.setItem("todo", JSON.stringify(todo));
}


function showList() {
  today_div.innerHTML = "<h2>Today's TodoList</h2>";
  future_div.innerHTML = "<h2>Future's TodoList</h2>"
  completed_div.innerHTML = "<h2>Completed TodoList</h2>"
  todo.forEach((element, index) => {
    const block = document.createElement("div");
    block.className = "block";
    const p1 = document.createElement("p");
    p1.textContent = `${index + 1}. ${element.name}`;
    const p2 = document.createElement("p");
    p2.textContent = `${element.date}`;
    const p3 = document.createElement("p");
    p3.textContent = `Priority: ${element.priority}`;
    const tick = document.createElement("button");
    tick.className = "tick";
    tick.id = index;
    tick.type = "button";
    tick.textContent = element.completed ? "↶" : "✓";
    const del = document.createElement("button");
    del.className = "delete";
    del.type = "button";
    del.textContent = "🗑";
    del.id = index;
    block.append(p1, p2, p3, tick, del);

    if (element.completed === true) completed_div.appendChild(block);
    else if (element.date === new Date(Date.now()).toISOString().split("T")[0]) today_div.appendChild(block);
    else future_div.appendChild(block);
  })
}


main.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    const index = e.target.id;
    todo.splice(index, 1);
    save();
    showList();
  }
  else if (e.target.classList.contains("tick")) {
    const index = e.target.id;
    todo[index].completed = !todo[index].completed;
    save();
    showList();
  }
})

btn.addEventListener("click", () => {
  const item_name = document.querySelector("#name").value;
  const date = document.querySelector("#date").value;
  const priority = document.querySelector("#priority").value;

  if (item_name.trim() === "" || date === "" || priority === "") {
    alert("Please Enter all detail");
    return;
  }
  const newData = {
    name: `${item_name}`,
    date: `${date}`,
    priority: `${priority}`,
    completed: false
  };

  todo.push(newData);
  save();
  console.log(todo);
  showList();
})

showList();