import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Student from "@/models/Student";

export async function GET() {
  try {
    await connectDB();

    const students = await Student.find().sort({
      createdAt: -1,
    });

    return NextResponse.json(students);
  } catch (error) {
    console.error("GET students error:", error);

    return NextResponse.json(
      { message: "Failed to fetch students" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();
    const { name, email, course } = body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof course !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !course.trim()
    ) {
      return NextResponse.json(
        { message: "Name, email, and course are required" },
        { status: 400 }
      );
    }

    const student = await Student.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      course: course.trim(),
    });

    return NextResponse.json(student, { status: 201 });
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        { message: "This email is already registered" },
        { status: 409 }
      );
    }

    console.error("POST student error:", error);

    return NextResponse.json(
      { message: "Failed to create student" },
      { status: 500 }
    );
  }
}