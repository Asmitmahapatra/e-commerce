import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { getUserFromToken } from '@/lib/auth';

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const token = authHeader.split(' ')[1];
  const user = await getUserFromToken(token);
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  await dbConnect();
  const orders = await Order.find({ user: user._id }).populate('products.product');
  return Response.json(orders);
}