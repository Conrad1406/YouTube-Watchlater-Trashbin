function addButton(row) {
  const menu = row.querySelector("#menu");
  const btn = document.createElement("button");
  btn.textContent = "Trashbin";
  menu.parentNode.insertBefore(btn, menu);
}