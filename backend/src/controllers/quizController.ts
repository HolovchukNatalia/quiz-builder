import { Request, Response } from "express";
import { Quiz, IQuiz } from "../models/Quiz";
import { v4 as uuidv4 } from "uuid";

export const createQuiz = async (req: Request, res: Response) => {
  try {
    const { title, questions } = req.body;

    if (
      !title ||
      !questions ||
      !Array.isArray(questions) ||
      questions.length === 0
    ) {
      return res.status(400).json({
        error: "Title and at least one question are required",
      });
    }

    const questionsWithIds = questions.map((q) => ({
      ...q,
      id: q.id || uuidv4(),
    }));

    const quiz = new Quiz({
      title: title.trim(),
      questions: questionsWithIds,
    });

    const savedQuiz = await quiz.save();

    res.status(201).json(savedQuiz);
  } catch (error: any) {
    console.error("Error creating quiz:", error);
    if (error.name === "ValidationError") {
      return res.status(400).json({
        error: "Validation error",
        details: error.message,
      });
    }
    res.status(500).json({
      error: "Internal server error",
    });
  }
};

export const getAllQuizzes = async (req: Request, res: Response) => {
  try {
    const quizzes = await Quiz.find(
      {},
      {
        title: 1,
        createdAt: 1,
        updatedAt: 1,
      }
    ).sort({ createdAt: -1 });

    const quizzesWithQuestionCount = quizzes.map((quiz) => ({
      _id: quiz._id,
      title: quiz.title,
      questionsCount: quiz.questions?.length || 0,
      createdAt: quiz.createdAt,
      updatedAt: quiz.updatedAt,
    }));

    res.json(quizzesWithQuestionCount);
  } catch (error) {
    console.error("Error fetching quizzes:", error);
    res.status(500).json({
      error: "Internal server error",
    });
  }
};

export const getQuizById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const quiz = await Quiz.findById(id);

    if (!quiz) {
      return res.status(404).json({
        error: "Quiz not found",
      });
    }

    res.json(quiz);
  } catch (error: any) {
    console.error("Error fetching quiz:", error);
    if (error.name === "CastError") {
      return res.status(400).json({
        error: "Invalid quiz ID format",
      });
    }
    res.status(500).json({
      error: "Internal server error",
    });
  }
};

export const deleteQuiz = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const deletedQuiz = await Quiz.findByIdAndDelete(id);

    if (!deletedQuiz) {
      return res.status(404).json({
        error: "Quiz not found",
      });
    }

    res.json({
      message: "Quiz deleted successfully",
      deletedQuiz: {
        _id: deletedQuiz._id,
        title: deletedQuiz.title,
      },
    });
  } catch (error: any) {
    console.error("Error deleting quiz:", error);
    if (error.name === "CastError") {
      return res.status(400).json({
        error: "Invalid quiz ID format",
      });
    }
    res.status(500).json({
      error: "Internal server error",
    });
  }
};
