const products = {
  4:{name:"Uma Musume Pretty Derby Trio Try iT Figure Still in Love Figure JAPAN Anime NEW",price:"THB 1,666.91",desc:"Good Smile Company Figure",image:"th-11134208-7ra0g-mcx7k9zlcdts57.jpg"},
  5:{name:"Umamusume Pretty Derby Daitaku Helios 1/7 Complete Figure(Pre-order)",price:"THB 6,900.00",desc:"Max Factory Figure",image:"vftbbhj24uem0hvvf24j2952025594513586012.jpg"},
  6:{name:"Gilgamesh Babylonia",price:"THB 7,900.00",desc:"Kotobukiya Figure",image:"s-l400.jpg"},
  7:{name:"Firefly - Honkai: Star Rail 1/6 (Imagination Studio)",price:"THB 15,800",desc:"Good Smile Company Figure",image:"teeITACLMADDZ2152024450.jpg"},
  8:{name:"Honkai: Star Rail Kafka 1/7 Scale Painted Figure",price:"THB 4,590.00",desc:"Good Smile Company Figure",image:"b3.jpg"},
  9:{name:"Uma Musume Pretty Derby Daiwa Scarlet Figure (Bandai)",price:"THB 670",desc:"Good Smile Company Figure",image:"tee5LUERJOT3G251020231148.jpg"},
  10:{name:"Uma Musume Pretty Derby - Daiwa Scarlet",price:"THB 7,200.00",desc:"Good Smile Company Figure",image:"n8.jpg"},
  11:{name:"Banpresto Umamusume : Pretty Derby BoC'z Mr.C.B.",price:"THB 850.00",desc:"Good Smile Company Figure",image:"ow.jpg"},
  12:{name:"Umamusume Pretty Derby - Fuji Kiseki",price:"THB 5,900.00",desc:"Good Smile Company Figure",image:"kv.jpg"},
  13:{name:"Sung Jin Woo - Solo Leveling 1/6 (VLAD Collectibles)",price:"THB 14,900",desc:"Good Smile Company Figure",image:"tee5QIRRSSXZB1920234033.jpg"},
  14:{name:"Aizen Sosuke (Verve Studio)",price:"THB 8,600",desc:"Good Smile Company Figure",image:"tee4PDBIOHOVS18120223956.jpg"},
  15:{name:"Pop Up Parade Jeanne d'Arc (Alter) Avenger",price:"THB 1,490.00",desc:"Good Smile Company Figure",image:"hf.jpg"}
};

let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.getElementById("cartItems");
const totalContainer = document.getElementById("total");

function renderCart() {
  cartContainer.innerHTML = "";
  let totalPrice = 0;

  if(cart.length === 0){
    cartContainer.innerHTML = "<p>Your cart is empty</p>";
    totalContainer.innerText = "";
    return;
  }

  cart.forEach(item => {
    const p = products[item.id];
    if(!p) return;

    const priceNum = parseFloat(p.price.replace(/[^0-9.-]+/g,""));
    totalPrice += priceNum * item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <p>Price: ${p.price}</p>
        <div>
          Quantity: <input type="number" min="1" value="${item.qty}" onchange="updateQty(${item.id}, this.value)">
          <button onclick="removeItem(${item.id})">Remove</button>
        </div>
      </div>
    `;
    cartContainer.appendChild(div);
  });
  totalContainer.innerText = "Total: THB " + totalPrice.toLocaleString();
}
function updateQty(id, value){
  cart = cart.map(item => item.id == id ? {...item, qty: parseInt(value)} : item);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
function removeItem(id){
  cart = cart.filter(item => item.id != id);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
function checkout(){
  if(cart.length === 0){
    alert("Your cart is empty!");
    return;
  }
  alert("Payment successful! Thank you for your purchase.");
  localStorage.removeItem("cart");
  cart = [];
  renderCart();
}
renderCart();
