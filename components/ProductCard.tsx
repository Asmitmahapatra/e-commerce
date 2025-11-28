import Image from 'next/image';
import Link from 'next/link';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category?: string;
  stock: number;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleAddToCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to add to cart');
      return;
    }
    const response = await fetch('/api/cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ productId: product._id, quantity: 1 }),
    });
    if (response.ok) {
      alert('Added to cart');
    } else {
      alert('Failed to add to cart');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <Image
        src={product.image || '/placeholder.jpg'}
        alt={product.name}
        width={200}
        height={200}
        className="w-full h-48 object-cover rounded-md"
      />
      <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
      <p className="text-gray-600 text-sm">{product.description}</p>
      <p className="text-xl font-bold mt-2">₹{product.price}</p>
      <div className="flex justify-between mt-4">
        <Link href={`/product/${product._id}`} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          View Details
        </Link>
        <button onClick={handleAddToCart} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          Add to Cart
        </button>
      </div>
    </div>
  );
}