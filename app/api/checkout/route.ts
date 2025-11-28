import Stripe from 'stripe';
import dbConnect from '@/lib/db';
import Cart from '@/models/Cart';
import Order from '@/models/Order';
import { getUserFromToken } from '@/lib/auth';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const token = authHeader.split(' ')[1];
  const user = await getUserFromToken(token);
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const cart = await Cart.findOne({ user: user._id }).populate('products.product');
  if (!cart || cart.products.length === 0) return Response.json({ error: 'Cart is empty' }, { status: 400 });
  const total = cart.products.reduce((sum: number, item: any) => sum + item.product.price * item.quantity, 0);
  const paymentIntent = await stripe.paymentIntents.create({
    amount: total * 100, // in cents
    currency: 'usd',
  });
  const order = new Order({
    user: user._id,
    products: cart.products.map((item: any) => ({
      product: item.product._id,
      quantity: item.quantity,
      price: item.product.price,
    })),
    total,
    paymentIntentId: paymentIntent.id,
  });
  await order.save();
  await Cart.findOneAndDelete({ user: user._id });
  return Response.json({ clientSecret: paymentIntent.client_secret });
}