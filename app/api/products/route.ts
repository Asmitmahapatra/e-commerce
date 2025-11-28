import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import { getUserFromToken } from '@/lib/auth';

export async function GET() {
  await dbConnect();
  const products = await Product.find({});
  return Response.json(products);
}

export async function POST(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const token = authHeader.split(' ')[1];
  const user = await getUserFromToken(token);
  if (!user || user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });
  await dbConnect();
  const product = new Product(await request.json());
  await product.save();
  return Response.json(product);
}