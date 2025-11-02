import usermodel from '@/models/user.model';
import dbconnect from '@/lib/dbconnect';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
    await dbconnect();
    try{
  const { email, name, password } = await request.json();
    if (!email || !name || !password) {
    return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
  }
    const existingUser = await usermodel.findOne({ email });
  if (existingUser) {
    return NextResponse.json({ message: 'User already exists' }, { status: 400 });
  } 
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new usermodel({
    email,
    name,
    password: hashedPassword,
    role: 'user',
    isVerified: false,
  });

    await newUser.save();
    return NextResponse.json({ message: 'User created successfully' }, { status: 201 });


    }catch(error){
        console.error('Error during user signup:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }

}

