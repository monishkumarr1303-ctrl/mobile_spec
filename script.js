const mobiles = [
  {
    id: 1,
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    image: "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s24-ultra-1.jpg",
    price: "$1,299",
    specs: {
      Display: '6.8" QHD+ AMOLED',
      Processor: "Snapdragon 8 Gen 3",
      RAM: "12 GB",
      Storage: "256 GB",
      Camera: "200 MP + 12 MP + 10 MP + 50 MP",
      Battery: "5000 mAh",
      OS: "Android 14",
      "5G": "Yes",
      Weight: "232 g",
    },
  },
  {
    id: 2,
    name: "Apple iPhone 15 Pro Max",
    brand: "Apple",
    image: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-1.jpg",
    price: "$1,199",
    specs: {
      Display: '6.7" Super Retina XDR OLED',
      Processor: "Apple A17 Pro",
      RAM: "8 GB",
      Storage: "256 GB",
      Camera: "48 MP + 12 MP + 12 MP",
      Battery: "4422 mAh",
      OS: "iOS 17",
      "5G": "Yes",
      Weight: "221 g",
    },
  },
  {
    id: 3,
    name: "Google Pixel 8 Pro",
    brand: "Google",
    image: "https://fdn2.gsmarena.com/vv/pics/google/google-pixel-8-pro-1.jpg",
    price: "$999",
    specs: {
      Display: '6.7" LTPO OLED',
      Processor: "Google Tensor G3",
      RAM: "12 GB",
      Storage: "128 GB",
      Camera: "50 MP + 48 MP + 48 MP",
      Battery: "5050 mAh",
      OS: "Android 14",
      "5G": "Yes",
      Weight: "213 g",
    },
  },
  {
    id: 4,
    name: "OnePlus 12",
    brand: "OnePlus",
    image: "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-12-1.jpg",
    price: "$799",
    specs: {
      Display: '6.82" LTPO AMOLED',
      Processor: "Snapdragon 8 Gen 3",
      RAM: "12 GB",
      Storage: "256 GB",
      Camera: "50 MP + 64 MP + 48 MP",
      Battery: "5400 mAh",
      OS: "Android 14",
      "5G": "Yes",
      Weight: "220 g",
    },
  },
  {
    id: 5,
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    image: "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-14-ultra-1.jpg",
    price: "$1,099",
    specs: {
      Display: '6.73" LTPO AMOLED',
      Processor: "Snapdragon 8 Gen 3",
      RAM: "16 GB",
      Storage: "512 GB",
      Camera: "50 MP + 50 MP + 50 MP + 50 MP",
      Battery: "5000 mAh",
      OS: "Android 14",
      "5G": "Yes",
      Weight: "229 g",
    },
  },
  {
    id: 6,
    name: "Samsung Galaxy A55",
    brand: "Samsung",
    image: "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-1.jpg",
    price: "$449",
    specs: {
      Display: '6.6" FHD+ Super AMOLED',
      Processor: "Exynos 1480",
      RAM: "8 GB",
      Storage: "128 GB",
      Camera: "50 MP + 12 MP + 5 MP",
      Battery: "5000 mAh",
      OS: "Android 14",
      "5G": "Yes",
      Weight: "213 g",
    },
  },
  {
    id: 7,
    name: "Apple iPhone 15",
    brand: "Apple",
    image: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-1.jpg",
    price: "$799",
    specs: {
      Display: '6.1" Super Retina XDR OLED',
      Processor: "Apple A16 Bionic",
      RAM: "6 GB",
      Storage: "128 GB",
      Camera: "48 MP + 12 MP",
      Battery: "3877 mAh",
      OS: "iOS 17",
      "5G": "Yes",
      Weight: "171 g",
    },
  },
  {
    id: 8,
    name: "Realme GT 6",
    brand: "Realme",
    image: "https://fdn2.gsmarena.com/vv/pics/realme/realme-gt6-1.jpg",
    price: "$599",
    specs: {
      Display: '6.78" LTPO AMOLED',
      Processor: "Snapdragon 8s Gen 3",
      RAM: "12 GB",
      Storage: "256 GB",
      Camera: "50 MP + 8 MP + 50 MP",
      Battery: "5500 mAh",
      OS: "Android 14",
      "5G": "Yes",
      Weight: "199 g",
    },
  },
  {
    id: 9,
    name: "Nothing Phone 2",
    brand: "Nothing",
    image: "https://fdn2.gsmarena.com/vv/pics/nothing/nothing-phone-2-1.jpg",
    price: "$699",
    specs: {
      Display: '6.7" LTPO AMOLED',
      Processor: "Snapdragon 8+ Gen 1",
      RAM: "12 GB",
      Storage: "256 GB",
      Camera: "50 MP + 50 MP",
      Battery: "4700 mAh",
      OS: "Android 13",
      "5G": "Yes",
      Weight: "201 g",
    },
  },
  {
    id: 10,
    name: "Vivo X100 Pro",
    brand: "Vivo",
    image: "https://fdn2.gsmarena.com/vv/pics/vivo/vivo-x100-pro-1.jpg",
    price: "$899",
    specs: {
      Display: '6.78" LTPO AMOLED',
      Processor: "Dimensity 9300",
      RAM: "16 GB",
      Storage: "512 GB",
      Camera: "50 MP + 50 MP + 50 MP",
      Battery: "5400 mAh",
      OS: "Android 14",
      "5G": "Yes",
      Weight: "225 g",
    },
  },
  {
    id: 11,
    name: "Motorola Edge 50 Pro",
    brand: "Motorola",
    image: "https://fdn2.gsmarena.com/vv/pics/motorola/motorola-edge-50-pro-1.jpg",
    price: "$599",
    specs: {
      Display: '6.7" pOLED',
      Processor: "Snapdragon 7 Gen 3",
      RAM: "12 GB",
      Storage: "256 GB",
      Camera: "50 MP + 13 MP + 10 MP",
      Battery: "4500 mAh",
      OS: "Android 14",
      "5G": "Yes",
      Weight: "186 g",
    },
  },
  {
    id: 12,
    name: "Oppo Find X7 Ultra",
    brand: "Oppo",
    image: "https://fdn2.gsmarena.com/vv/pics/oppo/oppo-find-x7-ultra-1.jpg",
    price: "$1,099",
    specs: {
      Display: '6.82" LTPO AMOLED',
      Processor: "Snapdragon 8 Gen 3",
      RAM: "16 GB",
      Storage: "512 GB",
      Camera: "50 MP + 50 MP + 50 MP + 50 MP",
      Battery: "5000 mAh",
      OS: "Android 14",
      "5G": "Yes",
      Weight: "221 g",
    },
  },
];

function renderCards(list) {
  const grid = document.getElementById("mobileGrid");
  grid.innerHTML = list
    .map(
      (m) => `
    <div class="card">
      <img src="${m.image}" alt="${m.name}" onerror="this.src='https://via.placeholder.com/240x160?text=No+Image'"/>
      <h3>${m.name}</h3>
      ${Object.entries(m.specs)
        .slice(0, 5)
        .map(([k, v]) => `<div class="spec">${k}: <span>${v}</span></div>`)
        .join("")}
      <div class="price">${m.price}</div>
    </div>`
    )
    .join("");
}

function filterMobiles() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  renderCards(mobiles.filter((m) => m.name.toLowerCase().includes(q) || m.brand.toLowerCase().includes(q)));
}

function populateSelects() {
  const opts = mobiles.map((m) => `<option value="${m.id}">${m.name}</option>`).join("");
  document.getElementById("phone1").innerHTML = `<option value="">-- Select Phone 1 --</option>${opts}`;
  document.getElementById("phone2").innerHTML = `<option value="">-- Select Phone 2 --</option>${opts}`;
}

function renderComparison() {
  const id1 = parseInt(document.getElementById("phone1").value);
  const id2 = parseInt(document.getElementById("phone2").value);
  const container = document.getElementById("comparisonTable");

  if (!id1 || !id2) { container.innerHTML = ""; return; }

  const p1 = mobiles.find((m) => m.id === id1);
  const p2 = mobiles.find((m) => m.id === id2);
  const keys = Object.keys(p1.specs);

  const rows = keys.map((key) => {
    const v1 = p1.specs[key];
    const v2 = p2.specs[key];
    return `<tr>
      <td>${key}</td>
      <td class="${v1 !== v2 ? 'better' : ''}">${v1}</td>
      <td class="${v1 !== v2 ? '' : ''}">${v2}</td>
    </tr>`;
  });

  container.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Spec</th>
          <th>${p1.name}</th>
          <th>${p2.name}</th>
        </tr>
      </thead>
      <tbody>
        ${rows.join("")}
        <tr>
          <td>Price</td>
          <td>${p1.price}</td>
          <td>${p2.price}</td>
        </tr>
      </tbody>
    </table>`;
}

renderCards(mobiles);
populateSelects();
