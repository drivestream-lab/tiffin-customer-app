"use client";
import { useEffect, useState } from "react";
import { getOrder, type Order } from "../../../lib/orders";

const WORDS: Record<string, string> = {
  placed: "We've sent your order to the restaurant.",
  accepted: "The restaurant is making your food.",
  ready: "Your food is ready for pickup.",
  "picked-up": "Your food is on its way.",
  delivered: "Delivered. Enjoy!",
  cancelled: "Your order was cancelled.",
};

export default function OrderPage({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<Order | null>(null);
  useEffect(() => {
    const load = () => getOrder(params.id).then(setOrder);
    load();
    const timer = setInterval(load, 10_000);
    return () => clearInterval(timer);
  }, [params.id]);
  return <main>{order ? WORDS[order.status] : "Loading"}</main>;
}
