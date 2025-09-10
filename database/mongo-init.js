db = db.getSiblingDB("ecommerce");
db.createCollection("products");
db.products.insertMany([
  { name: "T-Shirt", price: 19.99, description: "Soft cotton tee" },
  { name: "Mug", price: 9.99, description: "Ceramic mug" }
]);
