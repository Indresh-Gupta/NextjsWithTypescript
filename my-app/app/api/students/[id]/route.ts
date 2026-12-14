import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Student from "@/models/Student";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PUT(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { message: "Invalid student ID" },
        { status: 400 }
      );
    }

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

    await connectDB();

    const student = await Student.findByIdAndUpdate(
      id,
      {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        course: course.trim(),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!student) {
      return NextResponse.json(
        { message: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(student);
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

    console.error("PUT student error:", error);

    return NextResponse.json(
      { message: "Failed to update student" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { message: "Invalid student ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return NextResponse.json(
        { message: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error("DELETE student error:", error);

    return NextResponse.json(
      { message: "Failed to delete student" },
      { status: 500 }
    );
  }
}