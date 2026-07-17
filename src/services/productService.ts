import { products } from "@/types/product";

export async function getProducts() {
  return products;
}

export async function getProductById(id: number) {
  return products.find((product) => product.id === id);
}
