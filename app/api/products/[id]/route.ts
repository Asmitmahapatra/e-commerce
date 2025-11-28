import dbConnect from '@/lib/db';
import Product from '@/models/Product';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await dbConnect();
  const product = await Product.findById(id);
  if (!product) return Response.json({ error: 'Product not found' }, { status: 404 });
  return Response.json(product);
}