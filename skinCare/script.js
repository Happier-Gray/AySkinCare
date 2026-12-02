const bagKey = "rootRitualBag";

function getBag() {
  try {
    return JSON.parse(localStorage.getItem(bagKey)) || [];
  } catch {
    return [];
  }
}

function updateBagCount() {
  const count = getBag().reduce((total, item) => total + item.quantity, 0);
  const element = document.getElementById("bag-count");
  if (element) element.textContent = count;
}

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  updateBagCount();

  const addButton = document.querySelector("[data-add-to-bag]");
  if (addButton) {
    addButton.addEventListener("click", () => {
      const bag = getBag();
      const id = addButton.dataset.productId;
      const item = bag.find((product) => product.id === id);

      if (item) item.quantity += 1;
      else bag.push({ id, quantity: 1 });

      localStorage.setItem(bagKey, JSON.stringify(bag));
      updateBagCount();

      const message = document.getElementById("bag-message");
      if (message) message.textContent = "Added to your sample bag.";
    });
  }
});