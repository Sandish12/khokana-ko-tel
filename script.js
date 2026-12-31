const PHONE = "9779849277004";
const DEFAULT_PRODUCT = "Khokana Ko Tel oil";
const label = p => p.size ? `${p.name} (${p.size})` : p.name;

// Analytics-ready: events collect here; connect a free tool later if wanted.
window.dataLayer = window.dataLayer || [];
const track = event => window.dataLayer.push({ event });

const catalogue = document.getElementById("catalogue");
const orderForm = document.querySelector('[data-order="order"]');
const select = orderForm.elements.product;
const add = (parent, tag, text, cls) => {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return parent.appendChild(el);
};

(PRODUCTS.length ? PRODUCTS : [{ name: DEFAULT_PRODUCT }]).forEach(p => select.add(new Option(label(p))));

PRODUCTS.forEach(p => {
  const card = add(catalogue, "article", "", "card");
  if (p.image) {
    const img = add(card, "img");
    img.src = p.image; img.alt = `${label(p)} by Khokana Ko Tel`; img.loading = "lazy";
  }
  add(card, "h3", p.name);
  if (p.size) add(card, "p", p.size);
  add(card, "p", p.price || "Ask for today's price", "price");
  if (p.description) add(card, "p", p.description);
  const button = add(card, "button", "Choose this product", "button");
  button.addEventListener("click", () => {
    select.value = label(p);
    update();
    orderForm.scrollIntoView();
    orderForm.elements.qty.focus({ preventScroll: true });
  });
});
if (!PRODUCTS.length) {
  add(catalogue, "p", "Our product list with sizes and prices is being prepared. Send us a message and we will tell you what is available today.");
  add(catalogue, "a", "Ask what is available", "button").href = "#order";
}

function message(form) {
  const f = form.elements;
  const qty = Number(f.qty.value);
  const amount = `${qty} ${f.unit.value}${qty === 1 ? "" : "s"}`;
  const area = f.area.value.trim();
  const lines = form.dataset.order === "wholesale"
    ? ["Namaste, I have a wholesale enquiry for Khokana Ko Tel.", `Name/business: ${f.name.value.trim()}`, `Quantity: ${amount}`]
    : ["Namaste, I would like to order.", `Product: ${f.product.value}`, `Quantity: ${amount}`];
  if (area) lines.push(`Delivery area: ${area}`);
  lines.push("Please confirm availability, price and delivery.");
  return lines.join("\n");
}

const update = () => orderForm.querySelector(".preview").textContent = message(orderForm);
orderForm.addEventListener("input", update);
document.querySelectorAll("[data-order]").forEach(form => form.addEventListener("submit", e => {
  e.preventDefault();
  track(`${form.dataset.order}_whatsapp`);
  window.location.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(message(form))}`;
}));
document.querySelectorAll("[data-event]").forEach(el => el.addEventListener("click", () => track(el.dataset.event)));
document.getElementById("year").textContent = new Date().getFullYear();
update();
