const products: Record<string, { name: string; price: number }> = {
  shoes: { name: 'Running Shoes', price: 129 },
  hats: { name: 'Baseball Cap', price: 34 },
  bags: { name: 'Tote Bag', price: 45 },
}

export async function fetchProduct(id: string) {
  // Simulate slow data fetch
  await new Promise((r) => setTimeout(r, 1500))
  return products[id] ?? { name: 'Unknown Product', price: 0 }
}

export async function fetchInventory(id: string) {
  // Simulate even slower inventory check
  await new Promise((r) => setTimeout(r, 2500))
  return { count: Math.floor(Math.random() * 100) + 1 }
}
