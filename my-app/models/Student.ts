import mongoose, { Schema, Model } from "mongoose";

export interface IStudent {
  name: string;
  email: string;
  course: string;
}

const studentSchema = new Schema<IStudent>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    course: {
      type: String,
      required: [true, "Course is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Student: Model<IStudent> =
  (mongoose.models.Student as Model<IStudent>) ||
  mongoose.model<IStudent>("Student", studentSchema);

export default Student;