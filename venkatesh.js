// ===== Sample Data =====
const orders = [
  {
    id: "PO1001",
    description: "Office Stationery Purchase",
    supplier: "ABC Supplies",
    amount: 12500,
    status: "Approved",
    lines: [
      { line: 1, item: "Paper A4", desc: "A4 size white paper", qty: 50, price: 250 },
      { line: 2, item: "Pens", desc: "Ball pens blue", qty: 100, price: 10 }
    ]
  },
  {
    id: "PO1002",
    description: "Laptop Procurement",
    supplier: "TechnoMart",
    amount: 78000,
    status: "Pending",
    lines: [
      { line: 1, item: "Dell Laptop", desc: "i5 16GB RAM", qty: 5, price: 78000 }
    ]
  }
];

// ===== Populate Orders on Search =====
function searchData() {
  const tableBody = document.querySelector("#orderTable tbody");
  tableBody.innerHTML = "";

  orders.forEach((order) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${order.id}</td>
      <td>${order.description}</td>
      <td>${order.supplier}</td>
      <td>${order.amount}</td>
      <td>${order.status}</td>
    `;

    row.addEventListener("click", () => selectOrder(row, order));
    tableBody.appendChild(row);
  });
}

// ===== Handle Row Selection and Load Lines =====
function selectOrder(row, order) {
  document.querySelectorAll("#orderTable tr").forEach((r) => r.classList.remove("selected-row"));
  row.classList.add("selected-row");

  const lineBody = document.querySelector("#lineTable tbody");
  lineBody.innerHTML = "";

  order.lines.forEach((line) => {
    const r = document.createElement("tr");
    r.innerHTML = `
      <td>${line.line}</td>
      <td>${line.item}</td>
      <td>${line.desc}</td>
      <td>${line.qty}</td>
      <td>${line.price}</td>
    `;
    lineBody.appendChild(r);
  });
}
