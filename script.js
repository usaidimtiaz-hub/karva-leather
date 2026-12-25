// Add or change products here
const products = [
  { name: "Classic Wallet", type: "Wallets", price: 2500, image: "https://images.unsplash.com/photo-1629958317491-bd40c9fa757e?auto=format&fit=crop&q=70&w=800" },
  { name: "Brown Bifold", type: "Wallets", price: 2800, image: "https://images.unsplash.com/photo-1512414947060-048d53abb081?auto=format&fit=crop&q=70&w=800" },
  { name: "Slim Black Wallet", type: "Wallets", price: 2200, image: "https://images.unsplash.com/photo-1678449544865-c03dc897112d?auto=format&fit=crop&q=70&w=800" },
  { name: "Leather Belt", type: "Belts", price: 1800, image: "https://images.unsplash.com/photo-1705493655920-20c572928501?auto=format&fit=crop&q=70&w=800" },
  { name: "Crossbody Bag", type: "Bags", price: 8500, image: "https://images.unsplash.com/photo-1517612228538-cefdbc2c01e7?auto=format&fit=crop&q=70&w=800" },
  { name: "Travel Case", type: "Bags", price: 12000, image: "https://images.unsplash.com/photo-1649014259773-4ddd69b80ed9?auto=format&fit=crop&q=70&w=800" }
];
const $ = id => document.getElementById(id);
const cart = {};
function show(type) {
  $("products").innerHTML = "";
  products.filter(p => type === "All" || p.type === type).forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div class="photo"><img src="${p.image}" alt="${p.name}"></div><h3>${p.name}</h3><p>Rs. ${p.price.toLocaleString()}</p><button>Add to cart</button>`;
    card.querySelector("button").onclick = () => { cart[p.name] = (cart[p.name] || 0) + 1; update(); $("cart").classList.add("open"); };
    $("products").appendChild(card);
  });
  [...$("filters").children].forEach(b => b.classList.toggle("on", b.textContent === type));
}
function update() {
  let count = 0, total = 0;
  $("items").innerHTML = "";
  for (const name in cart) {
    const price = products.find(p => p.name === name).price;
    count += cart[name];
    total += price * cart[name];
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `<span>${name} x ${cart[name]}</span><button>Remove</button>`;
    row.querySelector("button").onclick = () => { delete cart[name]; update(); };
    $("items").appendChild(row);
  }
  $("count").textContent = count;
  $("total").textContent = "Total: Rs. " + total.toLocaleString();
}
["All", "Wallets", "Belts", "Bags"].forEach(t => {
  const b = document.createElement("button");
  b.textContent = t;
  b.onclick = () => show(t);
  $("filters").appendChild(b);
});
$("cartBtn").onclick = () => $("cart").classList.add("open");
$("close").onclick = () => $("cart").classList.remove("open");
$("form").onsubmit = e => { e.preventDefault(); e.target.reset(); $("sent").textContent = "Demo form: nothing was sent."; };
const watcher = new IntersectionObserver(list => list.forEach(e => e.isIntersecting && e.target.classList.add("seen")));
document.querySelectorAll(".reveal").forEach(el => watcher.observe(el));
show("All");
update();
