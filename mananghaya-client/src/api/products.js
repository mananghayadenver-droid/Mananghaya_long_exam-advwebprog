const API_BASE = '/api';

export async function fetchProducts() {
  const response = await fetch(`${API_BASE}/product`);
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  const data = await response.json();
  return data.products || [];
}

export async function fetchProduct(name) {
  const response = await fetch(`${API_BASE}/product/${encodeURIComponent(name)}`);
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error('Failed to fetch product');
  }
  const data = await response.json();
  return data.product;
}
