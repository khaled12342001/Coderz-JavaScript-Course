const orders = [
  { id: 101, customer: "Lina", status: "preparing" },
  { id: 102, customer: "Omar", status: "ready" },
  { id: 103, customer: "Sara", status: "collected" },
  { id: 104, customer: "Ali", status: "preparing" },
  { id: 105, customer: "Noor", status: "ready" },
];

function renderOrders(orders) {
  // 1. Select all six elements
  const preparingList = document.getElementById("preparingList");
  const readyList = document.getElementById("readyList");
  const preparingCount = document.getElementById("preparingCount");
  const readyCount = document.getElementById("readyCount");
  const emptyPreparing = document.getElementById("emptyPreparing");
  const emptyReady = document.getElementById("emptyReady");

  console.log(
    preparingList,
    readyList,
    preparingCount,
    readyCount,
    emptyPreparing,
    emptyReady,
  );

  // 2. Clear old rows
  preparingList.innerHTML = "";
  readyList.innerHTML = "";

  // 3. Read each order
  orders.forEach(function (order) {
    if (order.status === "collected") {
      return;
    }
    // 4. Create a separate li
    const li = document.createElement("li");

    li.textContent = `#${order.id} - ${order.customer}`;

    // 5. Append to matching list
    if (order.status === "preparing") {
      preparingList.append(li);
    } else if (order.status === "ready") {
      // 6. Add ready-order class
      li.classList.add("ready-order");

      readyList.append(li);
    }
  });

  // 7. Update counters
  preparingCount.textContent = preparingList.children.length;
  readyCount.textContent = readyList.children.length;

  // 8. Show or hide empty messages
  emptyPreparing.hidden = preparingList.children.length !== 0;
  emptyReady.hidden = readyList.children.length !== 0;
}

renderOrders(orders);

renderOrders(orders);
