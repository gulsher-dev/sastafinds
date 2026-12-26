const grid = document.getElementById("grid");

function show(cat) {
  grid.innerHTML = products
    .filter(p => cat === "all" || p.cat === cat)
    .map(p => `
      <div class="card">
        <div class="pic">${p.image ? `<img src="${p.image}" alt="${p.name}">` : p.emoji}</div>
        <h3>${p.name}</h3>
        <p class="price">${p.price}</p>
        <a href="${p.link}" target="_blank" rel="sponsored nofollow noopener">Buy on ${p.store}</a>
      </div>`)
    .join("");
}

document.querySelectorAll("nav button").forEach(btn => {
  btn.onclick = () => {
    document.querySelector("nav .active").classList.remove("active");
    btn.classList.add("active");
    show(btn.dataset.cat);
  };
});

show("all");
