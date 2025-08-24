import { NextResponse } from "next/server";
import { connectDB } from "@/lib/config/db";
import TodoModel from "@/lib/models/TodoModel";
import { getDataFromToken } from "@/lib/helpers/getDataFromToken";
import { NextRequest } from "next/server";

const LoadDB = async () => {
  await connectDB();
};

LoadDB();

// GET - Fetch user's todos
export async function GET(request: NextRequest) {
  try {
    const userId = await getDataFromToken(request);
    const todos = await TodoModel.find({ userId });
    return NextResponse.json({ todos: todos });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

// POST - Create new todo
export async function POST(request: NextRequest) {
  try {
    const userId = await getDataFromToken(request);
    const { title, description } = await request.json();
    
    await TodoModel.create({
      title,
      description,
      userId
    });
    
    return NextResponse.json({ msg: "Todo Created" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

// DELETE - Delete todo
export async function DELETE(request: NextRequest) {
  try {
    const userId = await getDataFromToken(request);
    const mongoId = await request.nextUrl.searchParams.get("mongoId");
    
    // Ensure user can only delete their own todos
    await TodoModel.findOneAndDelete({ _id: mongoId, userId });
    
    return NextResponse.json({ msg: "Todo Deleted" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

// PUT - Update todo status
export async function PUT(request: NextRequest) {
  try {
    const userId = await getDataFromToken(request);
    const mongoId = await request.nextUrl.searchParams.get("mongoId");
    
    // Ensure user can only update their own todos
    await TodoModel.findOneAndUpdate(
      { _id: mongoId, userId },
      { $set: { isCompleted: true } }
    );
    
    return NextResponse.json({ msg: "Todo Completed" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}