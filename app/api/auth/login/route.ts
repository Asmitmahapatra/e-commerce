import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function POST(request: Request) {
  await dbConnect();
  const { email, password } = await request.json();
  const user = await User.findOne({ email });
  if (!user || !await bcrypt.compare(password, user.password)) {
    return Response.json({ error: 'Invalid credentials' }, { status: 401 });
  }
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!);
  return Response.json({ token });
}