export type Order = { id: string; restaurant_id: string; status: string; placed_at: string };

export async function getOrder(id: string): Promise<Order> {
  const res = await fetch(`/api/orders/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("order_not_found");
  return res.json();
}
