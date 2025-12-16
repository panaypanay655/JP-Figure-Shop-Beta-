const products = [
  {
    id: 1,
    name: "[เทียนกวาน] สวรรค์ประทานพร: ฟิกเกอร์ 1/7 ฮวาเฉิง ราชาผี",
    price: 6650,
    image: "my.jpg",
    description: "Introducing the Hua Cheng - 1/7 Scale Figure from Tian Guan Ci Fu.",
  },
  {
    id: 2,
    name: "Kimetsu no Yaiba - Tanjiro",
    price: 695,
    image: "ak.jpg",
    description: "Official licensed Tanjiro Kamado figure.",
  },
  {
    id: 3,
    name: "Umamusume Pretty Derby - Agnes Tachyon",
    price: 6700,
    image: "e6e4q4.jpg",
    description: "Limited edition figure from Umamusume series.",
  }
];

<button id="addToCartBtn" class="btn-primary">Add to Cart</button>

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = PRODUCTS[id];

  const found = cart.find(item => item.id === id);
  if (found) {
    found.qty += 1;
  } else {
    cart.push({ ...product, id, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("✅ Added to cart");
}
