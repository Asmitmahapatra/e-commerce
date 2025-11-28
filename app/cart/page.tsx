'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface CartItem {
  product: {
    _id: string;
    name: string;
    price: number;
    image?: string;
  };
  quantity: number;
}

export default function Cart() {
  const [cart, setCart] = useState<{ products: CartItem[] }>({ products: [] });
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    fetch('/api/cart', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(setCart);
  }, [router]);

  const checkout = () => {
    router.push('/checkout');
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Cart</h1>
      {cart.products.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cart.products.map(item => (
            <div key={item.product._id} className="flex items-center border p-4 mb-2 rounded">
              <img src={item.product.image || '/placeholder.png'} alt={item.product.name} className="w-16 h-16 object-cover mr-4" />
              <div>
                <h2 className="font-semibold">{item.product.name}</h2>
                <p>₹{item.product.price} x {item.quantity}</p>
              </div>
            </div>
          ))}
          <button onClick={checkout} className="bg-green-500 text-white px-4 py-2 rounded">Checkout</button>
        </div>
      )}
    </div>
  );
}