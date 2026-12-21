const STORAGE_KEY = "stockflow_inventory_v1";
const starterProducts = [
  { id: 1, code: "P101", name: "Laptop", price: 45000, quantity: 10 },
  { id: 2, code: "P102", name: "Mouse", price: 500, quantity: 3 },
  { id: 3, code: "P103", name: "Keyboard", price: 1200, quantity: 7 },
  { id: 4, code: "P104", name: "Monitor", price: 12000, quantity: 2 },
  { id: 5, code: "P105", name: "Headphone", price: 1500, quantity: 4 }
];

let products = loadProducts();
const $ = (id) => document.getElementById(id);
const currency = (amount) => "₹" + Number(amount).toLocaleString("en-IN", { maximumFractionDigits: 2 });
function loadProducts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : starterProducts;
  } catch { return starterProducts; }
}
function saveProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  $("topStatus")?.replaceChildren();
}
function stockStatus(product) {
  if (product.quantity === 0) return { label: "Out of stock", className: "out" };
  if (product.quantity <= 5) return { label: "Low stock", className: "low" };
  return { label: "In stock", className: "healthy" };
}
function render() {
  const search = $("searchInput").value.trim().toLowerCase();
  const filter = $("stockFilter").value;
  const sort = $("sortSelect").value;
  let visible = products.filter(p => `${p.name} ${p.code}`.toLowerCase().includes(search));
  visible = visible.filter(p => {
    const status = stockStatus(p).className;
    return filter === "all" || (filter === "low" && status === "low") ||
      (filter === "healthy" && status === "healthy") || (filter === "out" && status === "out");
  });
  visible.sort((a,b) => sort === "price-high" ? b.price-a.price :
    sort === "price-low" ? a.price-b.price : sort === "quantity" ? a.quantity-b.quantity :
    a.name.localeCompare(b.name));

  $("inventoryBody").innerHTML = visible.map(p => {
    const status = stockStatus(p);
    return `<tr>
      <td><div class="product-cell"><span class="product-thumb">▣</span>${escapeHTML(p.name)}</div></td>
      <td><span class="code-pill">${escapeHTML(p.code)}</span></td>
      <td><span class="price">${currency(p.price)}</span></td>
      <td><span class="qty">${p.quantity}</span></td>
      <td><span class="status ${status.className}">${status.label}</span></td>
      <td><div class="action-buttons"><button class="icon-btn" title="Edit product" aria-label="Edit ${escapeHTML(p.name)}" onclick="editProduct(${p.id})">✎</button><button class="icon-btn" title="Delete product" aria-label="Delete ${escapeHTML(p.name)}" onclick="deleteProduct(${p.id})">⌫</button></div></td>
    </tr>`;
  }).join("");
  $("emptyState").hidden = visible.length !== 0;
  $("showingText").textContent = `Showing ${visible.length} of ${products.length} products`;
  $("totalProducts").textContent = products.length;
  $("totalUnits").textContent = products.reduce((sum,p) => sum + p.quantity, 0).toLocaleString("en-IN");
  $("inventoryValue").textContent = currency(products.reduce((sum,p) => sum + p.price*p.quantity, 0));
  $("lowStock").textContent = products.filter(p => p.quantity > 0 && p.quantity <= 5).length;
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
}
function showToast(message) {
  const toast = $("toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}
function openModal(product = null) {
  $("productForm").reset();
  $("editId").value = product ? product.id : "";
  $("modalTitle").textContent = product ? "Edit product" : "Add a product";
  $("productName").value = product?.name || "";
  $("productCode").value = product?.code || "";
  $("productPrice").value = product?.price ?? "";
  $("productQuantity").value = product?.quantity ?? "";
  $("modalBackdrop").hidden = false;
  $("productName").focus();
}
function closeModal() { $("modalBackdrop").hidden = true; }
function editProduct(id) {
  const product = products.find(p => p.id === id);
  if (product) openModal(product);
}
function deleteProduct(id) {
  const product = products.find(p => p.id === id);
  if (!product || !confirm(`Delete "${product.name}" from inventory?`)) return;
  products = products.filter(p => p.id !== id); saveProducts(); render(); showToast("Product deleted.");
}
$("productForm").addEventListener("submit", event => {
  event.preventDefault();
  const id = $("editId").value;
  const code = $("productCode").value.trim().toUpperCase();
  const name = $("productName").value.trim();
  const price = Number($("productPrice").value);
  const quantity = Number($("productQuantity").value);
  if (products.some(p => p.code.toLowerCase() === code.toLowerCase() && String(p.id) !== id)) {
    alert("This product code already exists. Please use a unique code."); return;
  }
  if (!name || !code || !Number.isFinite(price) || price < 0 || !Number.isInteger(quantity) || quantity < 0) {
    alert("Please enter valid product details."); return;
  }
  if (id) {
    const index = products.findIndex(p => p.id === Number(id));
    products[index] = { ...products[index], name, code, price, quantity };
    showToast("Product updated successfully.");
  } else {
    products.push({ id: Date.now(), name, code, price, quantity });
    showToast("Product added successfully.");
  }
  saveProducts(); render(); closeModal();
});
$("addTopBtn").addEventListener("click", () => openModal());
$("closeModal").addEventListener("click", closeModal);
$("cancelBtn").addEventListener("click", closeModal);
$("modalBackdrop").addEventListener("click", e => { if (e.target === $("modalBackdrop")) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
["searchInput", "stockFilter", "sortSelect"].forEach(id => $(id).addEventListener("input", render));
$("exportBtn").addEventListener("click", () => {
  const rows = [["Product Name","Product Code","Unit Price (INR)","Quantity","Stock Status"],
    ...products.map(p => [p.name,p.code,p.price,p.quantity,stockStatus(p).label])];
  const csv = rows.map(row => row.map(value => `"${String(value).replace(/"/g,'""')}"`).join(",")).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob); const link = document.createElement("a");
  link.href = url; link.download = "inventory-report.csv"; link.click(); URL.revokeObjectURL(url);
  showToast("Inventory CSV exported.");
});
render();