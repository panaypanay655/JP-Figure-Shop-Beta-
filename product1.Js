const products = {
  4:{
    name:"Uma Musume Pretty Derby Trio Try iT Figure Still in Love Figure JAPAN Anime NEW",
    price:"THB 1,666.91",
    desc:"Good Smile Company Figure",
    image:"th-11134208-7ra0g-mcx7k9zlcdts57.jpg"
  },
  5:{
    name:"Umamusume Pretty Derby Daitaku Helios 1/7 Complete Figure(Pre-order)",
    price:"THB 6,900.00",
    desc:"Max Factory Figure",
    image:"vftbbhj24uem0hvvf24j2952025594513586012.jpg"
  },
  6:{
    name:"Gilgamesh Babylonia",
    price:"THB 7,900.00",
    desc:"Kotobukiya Figure",
    image:"s-l400.jpg"
  },
  7:{
    name:"Firefly - Honkai: Star Rail 1/6 (Imagination Studio)",
    price:"THB 15,800",
    desc:"Good Smile Company Figure",
    image:"teeITACLMADDZ2152024450.jpg"
  },
  8:{
    name:"Honkai: Star Rail Kafka 1/7 Scale Painted Figure",
    price:"THB 4,590.00",
    desc:"Good Smile Company Figure",
    image:"b3.jpg"
  },
  9:{
    name:"Uma Musume Pretty Derby Daiwa Scarlet Figure (Bandai)",
    price:"THB 670",
    desc:"Good Smile Company Figure",
    image:"tee5LUERJOT3G251020231148.jpg"
  },
  10:{
    name:"Uma Musume Pretty Derby - Daiwa Scarlet",
    price:"THB 7,200.00",
    desc:"Good Smile Company Figure",
    image:"n8.jpg"
  },
  11:{
    name:"Banpresto Umamusume : Pretty Derby BoC'z Mr.C.B.",
    price:"THB 850.00",
    desc:"Good Smile Company Figure",
    image:"ow.jpg"
  },
  12:{
    name:"Umamusume Pretty Derby - Fuji Kiseki",
    price:"THB 5,900.00",
    desc:"Good Smile Company Figure",
    image:"kv.jpg"
  },
  13:{
    name:"Sung Jin Woo - Solo Leveling 1/6 (VLAD Collectibles)",
    price:"THB 14,900",
    desc:"Good Smile Company Figure",
    image:"tee5QIRRSSXZB1920234033.jpg"
  },
  14:{
    name:"Aizen Sosuke (Verve Studio)",
    price:"THB 8,600",
    desc:"Good Smile Company Figure",
    image:"tee4PDBIOHOVS18120223956.jpg"
  },
  15:{
    name:"Pop Up Parade Jeanne d'Arc (Alter) Avenger",
    price:"THB 1,490.00",
    desc:"Good Smile Company Figure",
    image:"hf.jpg"
  }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const product = products[id];

if(product){
  document.getElementById("name").innerText = product.name;
  document.getElementById("price").innerText = product.price;
  document.getElementById("desc").innerText = product.desc;
  document.getElementById("image").src = product.image;
}else{
  document.body.innerHTML = "<h1 style='padding:40px'>Product not found</h1>";
}

document.getElementById("buyBtn").onclick = () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.id == id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: parseInt(id),
      qty: 1
    });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "cart.html";
};