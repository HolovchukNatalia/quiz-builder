import mongoose, { Document, Schema } from "mongoose";

export interface IQuestion {
  id: string;
  type: "boolean" | "input" | "checkbox";
  question: string;
  options?: string[];
  correctAnswer?: string | string[] | boolean;
}

export interface IQuiz extends Document {
  title: string;
  questions: IQuestion[];
  createdAt: Date;
  updatedAt: Date;
}

const QuestionSchema = new Schema({
  id: { type: String, required: true },
  type: {
    type: String,
    required: true,
    enum: ["boolean", "input", "checkbox"],
  },
  question: { type: String, required: true },
  options: [{ type: String }],
  correctAnswer: { type: Schema.Types.Mixed },
});

const QuizSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 200,
    },
    questions: {
      type: [QuestionSchema],
      required: true,
      validate: {
        validator: function (questions: IQuestion[]) {
          return questions.length > 0;
        },
        message: "Quiz must have at least one question",
      },
    },
  },
  {
    timestamps: true,
  }
);

export const Quiz = mongoose.model<IQuiz>("Quiz", QuizSchema);
