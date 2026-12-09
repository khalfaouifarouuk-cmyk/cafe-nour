const WHATSAPP = "213XXXXXXXXX";

const MENU_ITEMS = [
  {
    category: "Café chaud",
    name: "Espresso",
    desc: "Café intense et corsé",
    price: "150 DA",
    img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&q=80"
  },
  {
    category: "Café chaud",
    name: "Cappuccino",
    desc: "Espresso, lait mousseux, cacao",
    price: "250 DA",
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80"
  },
  {
    category: "Café chaud",
    name: "Latte",
    desc: "Espresso avec lait onctueux",
    price: "280 DA",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80"
  },
  {
    category: "Spécialités",
    name: "Mocha",
    desc: "Café, chocolat, lait",
    price: "320 DA",
    img: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&q=80"
  },
  {
    category: "Spécialités",
    name: "Matcha Latte",
    desc: "Thé matcha premium, lait",
    price: "350 DA",
    img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80"
  },
  {
    category: "Boissons froides",
    name: "Café glacé",
    desc: "Espresso froid, lait, glace",
    price: "300 DA",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80"
  }
];

const grid = document.getElementById("menu-grid");

MENU_ITEMS.forEach(item => {
  const card = document.createElement("div");
  card.className = "menu-card";
  card.innerHTML = `
    <img src="${item.img}" alt="${item.name}" class="menu-image" loading="lazy">
    <div class="menu-info">
      <div class="menu-category">${item.category}</div>
      <h3 class="menu-name">${item.name}</h3>
      <div class="menu-desc">${item.desc}</div>
      <div class="menu-footer">
        <div class="menu-price">${item.price}</div>
        <button class="btn-order" onclick="order('${item.name}', '${item.price}')">Commander</button>
      </div>
    </div>
  `;
  grid.appendChild(card);
});

function order(name, price) {
  const msg = `Bonjour Café Nour ☕\nJe souhaite commander:\n• ${name}\n• Prix: ${price}\n\nMerci!`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
}

// QR Code
const qrUrl = window.location.href;
const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrUrl)}`;
const qrContainer = document.getElementById("qr-code");
if (qrContainer) {
  qrContainer.innerHTML = `<img src="${qrApi}" alt="QR Code">`;
}
