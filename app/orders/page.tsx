'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Order {
  _id: string;
  products: {
    product: {
      name: string;
      price: number;
    };
    quantity: number;
    price: number;
  }[];
  total: number;
  status: string;
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    fetch('/api/orders', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(setOrders);
  }, [router]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <div>
          {orders.map(order => (
            <div key={order._id} className="border p-4 mb-2 rounded">
              <p>Total: ₹{order.total}</p>
              <p>Status: {order.status}</p>
              <ul>
                {order.products.map((item, index) => (
                  <li key={index}>{item.product.name} x {item.quantity} - ₹{item.price}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}