// Minimal: adicionar ao localStorage e limpar (formulário/lista)
const $ = (s) => document.querySelector(s);
const form = $("#product-form");
const tbody = $("#tbody");
const summary = $("#summary");
const clearAllBtn = $("#clearAll");

const fields = {
  sku: $("#sku"),
  name: $("#name"),
  price: $("#price"),
  stock: $("#stock"),
};

let items = load();

function load() {
  try {
    return JSON.parse(localStorage.getItem("minimal_inventory")) || [];
  } catch {
    return [];
  }
}
function save() {
  localStorage.setItem("minimal_inventory", JSON.stringify(items));
}
function money(n) {
  return Number(n || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
function escape(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function render() {
  tbody.innerHTML = "";
  let total = 0;
  for (const it of items) {
    total += Number(it.price) * Number(it.stock);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${escape(it.sku)}</td>
      <td>${escape(it.name)}</td>
      <td>${Number(it.price).toFixed(2)}</td>
      <td>${Number(it.stock)}</td>
    `;
    tbody.appendChild(tr);
  }
  summary.textContent = `${items.length} itens • Total: ${money(total)}`;
}

// Adicionar
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const payload = {
    sku: fields.sku.value.trim(),
    name: fields.name.value.trim(),
    price: Number(fields.price.value || 0),
    stock: Number(fields.stock.value || 0),
  };
  if (!payload.sku || !payload.name) return alert("Preencha SKU e Nome.");
  if (payload.price < 0 || payload.stock < 0)
    return alert("Valores negativos não são permitidos.");

  items.push(payload);
  save();
  render();
  form.reset();
  fields.sku.focus();
});

// Limpar formulário (já é o botão type="reset")

// Limpar lista inteira
clearAllBtn.addEventListener("click", () => {
  if (!confirm("Apagar todos os itens da lista?")) return;
  items = [];
  save();
  render();
});

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  render();
});
