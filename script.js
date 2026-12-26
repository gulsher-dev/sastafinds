const grid = document.getElementById("grid");
const search = document.getElementById("search");
let category = "all";

function show() {
  const word = search.value.toLowerCase();
  const list = products.filter(p =>
    (category === "all" || p.cat === category) && p.name.toLowerCase().includes(word));

  grid.innerHTML = list.map((p, i) => `
    <div class="card" style="--i:${i}">
      <div class="pic">
        <span class="tag">${p.cat}</span>
        ${p.image ? `<img src="${p.image}" alt="${p.name}">` : p.emoji}
      </div>
      <h3>${p.name}</h3>
      <p class="price">${p.price}</p>
      <a href="${p.link}" target="_blank" rel="sponsored nofollow noopener">Buy on ${p.store} →</a>
    </div>`).join("") || `<p class="empty">No products found</p>`;
}

document.querySelectorAll("nav button").forEach(btn => {
  btn.onclick = () => {
    document.querySelector("nav .active").classList.remove("active");
    btn.classList.add("active");
    category = btn.dataset.cat;
    show();
  };
});

search.oninput = show;
show();
