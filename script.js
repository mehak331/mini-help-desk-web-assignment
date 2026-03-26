const ticketList = document.getElementById("ticketList");

function addTicket() {
  let title = document.getElementById("title").value;
  let priority = document.getElementById("priority").value;
  let error = document.getElementById("error");

  if (title.trim() === "") {
    error.textContent = "Title is required!";
    return;
  }

  error.textContent = "";

  let colorClass = "";
  if (priority === "Low") colorClass = "low";
  else if (priority === "Medium") colorClass = "medium";
  else colorClass = "high";

  let li = document.createElement("li");

  li.innerHTML = `
    <strong>${title}</strong> - 
    <span class="${colorClass}">${priority}</span>
    <button class="delete-btn" onclick="deleteTicket(this)">Delete</button>
  `;

  ticketList.appendChild(li);
  updateTicketCount();

  document.getElementById("title").value = "";
}

function deleteTicket(btn) {
  btn.parentElement.remove();
  updateTicketCount();
}

/* SEARCH */
document.getElementById("search").addEventListener("input", function () {
  const filter = this.value.toLowerCase();

  Array.from(ticketList.children).forEach(li => {
    const text = li.textContent.toLowerCase();
    li.style.display = text.includes(filter) ? "" : "none";
  });
});

/* COUNT */
function updateTicketCount() {
  document.getElementById("ticket-count").textContent = ticketList.children.length;
}