const WHATSAPP = "213551837779";

const MENU_ITEMS = {
  chaud: [
    { name: "Espresso", desc: "Intense et corsé, 30ml", price: "150 DA", img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=200&q=80" },
    { name: "Cappuccino", desc: "Espresso, lait mousseux, cacao", price: "250 DA", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200&q=80" },
    { name: "Latte", desc: "Espresso avec lait onctueux", price: "280 DA", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&q=80" },
    { name: "Americano", desc: "Espresso allongé, doux", price: "200 DA", img: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=200&q=80" }
  ],
  froid: [
    { name: "Café glacé", desc: "Espresso froid, lait, glace", price: "300 DA", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&q=80" },
    { name: "Frappuccino", desc: "Café mixé, crème, glace", price: "350 DA", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200&q=80" },
    { name: "Smoothie café", desc: "Café, banane, lait d'amande", price: "380 DA", img: "https://images.unsplash.com/photo-1623930154261-37f8a0fd5d9f?w=200&q=80" }
  ],
  special: [
    { name: "Mocha", desc: "Café, chocolat, lait", price: "320 DA", img: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=200&q=80" },
    { name: "Matcha Latte", desc: "Thé matcha premium, lait", price: "350 DA", img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=200&q=80" },
    { name: "Chocolat chaud", desc: "Chocolat belge, lait frais", price: "300 DA", img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=200&q=80" }
  ]
};

const menuList = document.getElementById("menu-list");
const tabs = document.querySelectorAll(".tab");

function renderMenu(category) {
  menuList.innerHTML = MENU_ITEMS[category].map(item => `
    <div class="menu-item">
      <img src="${item.img}" alt="${item.name}" class="menu-item-img" loading="lazy" onerror="this.src='https://placehold.co/140x140/f5ede4/6f4e37?text=${encodeURIComponent(item.name)}'">
      <div class="menu-item-info">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
      </div>
      <div class="menu-item-price">${item.price}</div>
    </div>
  `).join("");
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderMenu(tab.dataset.tab);
  });
});

renderMenu("chaud");

// QR Code
const qrUrl = window.location.href;
const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrUrl)}`;
const qrContainer = document.getElementById("qr-code");
if (qrContainer) {
  qrContainer.innerHTML = `<img src="${qrApi}" alt="QR Code">`;
}
