function filterCategory(category) {
  const products = document.querySelectorAll(".product-card");

  products.forEach(product => {
    if (category === "all") {
      product.style.display = "block";
    } else {
      const productCategory = product.getAttribute("data-category");
      product.style.display =
        productCategory === category ? "block" : "none";
    }
  });
}
