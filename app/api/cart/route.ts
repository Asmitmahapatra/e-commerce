import dbConnect from '@/lib/db';
import Cart from '@/models/Cart';
import { getUserFromToken } from '@/lib/auth';

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const token = authHeader.split(' ')[1];
  const user = await getUserFromToken(token);
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const cart = await Cart.findOne({ user: user._id }).populate('products.product');
  return Response.json(cart || { products: [] });
}

export async function POST(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const token = authHeader.split(' ')[1];
  const user = await getUserFromToken(token);
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const { productId, quantity } = await request.json();
  let cart = await Cart.findOne({ user: user._id });
  if (!cart) {
    cart = new Cart({ user: user._id, products: [] });
  }
  const existingProduct = cart.products.find((p: { product: any, quantity: number }) => p.product.toString() === productId);
  if (existingProduct) {
    existingProduct.quantity += quantity;
  } else {
    cart.products.push({ product: productId, quantity });
  }
  await cart.save();
  return Response.json(cart);
}