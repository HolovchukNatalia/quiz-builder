"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { quizApi } from "../../../lib/api";
import { Quiz, Question } from "../../../types/quiz";

export default function QuizDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const quizId = params.id as string;

  const fetchQuiz = async () => {
    if (!quizId) return;

    try {
      setLoading(true);
      setError(null);
      const data = await quizApi.getQuizById(quizId);
      setQuiz(data);
    } catch (err: any) {
      console.error("Error fetching quiz:", err);
      if (err.response?.status === 404) {
        setError("Quiz not found. It may have been deleted.");
      } else {
        setError("Failed to load quiz. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!quiz) return;

    const confirmed = confirm(
      `Are you sure you want to delete "${quiz.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      await quizApi.deleteQuiz(quiz._id);
      router.push("/quizzes");
    } catch (err: any) {
      console.error("Error deleting quiz:", err);
      alert("Failed to delete quiz. Please try again.");
      setDeleting(false);
    }
  };

  useEffect(() => {
    fetchQuiz();
  }, [quizId]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading quiz...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-md p-6">
          <div className="flex items-center mb-4">
            <div className="text-red-400 mr-3">⚠️</div>
            <div>
              <h3 className="text-red-800 font-semibold">Error</h3>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
          <div className="flex space-x-4">
            <button onClick={fetchQuiz} className="button-primary">
              Try Again
            </button>
            <Link href="/quizzes" className="button-secondary">
              Back to Quizzes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!quiz) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <Link href="/quizzes" className="hover:text-blue-600">
            All Quizzes
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{quiz.title}</span>
        </div>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {quiz.title}
            </h1>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>{quiz.questions.length} questions</span>
              <span>•</span>
              <span>
                Created {new Date(quiz.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="button-danger"
            >
              {deleting ? "Deleting..." : "Delete Quiz"}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Questions</h2>

        {quiz.questions.map((question, index) => (
          <QuestionDisplay
            key={question.id}
            question={question}
            index={index}
          />
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <div className="flex justify-center">
          <Link href="/quizzes" className="button-secondary">
            Back to All Quizzes
          </Link>
        </div>
      </div>
    </div>
  );
}

interface QuestionDisplayProps {
  question: Question;
  index: number;
}

function QuestionDisplay({ question, index }: QuestionDisplayProps) {
  const renderQuestionContent = () => {
    switch (question.type) {
      case "boolean":
        return (
          <div className="mt-3">
            <p className="text-sm font-medium text-gray-700 mb-2">
              Type: True/False
            </p>
            <div className="flex space-x-4">
              <div
                className={`px-3 py-1 rounded text-sm ${
                  question.correctAnswer === true
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                True {question.correctAnswer === true && "✓"}
              </div>
              <div
                className={`px-3 py-1 rounded text-sm ${
                  question.correctAnswer === false
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                False {question.correctAnswer === false && "✓"}
              </div>
            </div>
          </div>
        );

      case "input":
        return (
          <div className="mt-3">
            <p className="text-sm font-medium text-gray-700 mb-2">
              Type: Short Text Answer
            </p>
            <div className="bg-green-50 border border-green-200 rounded-md p-3">
              <p className="text-sm text-green-800">
                <strong>Expected answer:</strong>{" "}
                {question.correctAnswer as string}
              </p>
            </div>
          </div>
        );

      case "checkbox":
        return (
          <div className="mt-3">
            <p className="text-sm font-medium text-gray-700 mb-2">
              Type: Multiple Choice
            </p>
            <div className="space-y-2">
              {question.options?.map((option, optionIndex) => (
                <div
                  key={optionIndex}
                  className={`flex items-center p-2 rounded border ${
                    Array.isArray(question.correctAnswer) &&
                    question.correctAnswer.includes(option)
                      ? "bg-green-50 border-green-200"
                      : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="w-4 h-4 border border-gray-300 rounded mr-3 flex items-center justify-center">
                    {Array.isArray(question.correctAnswer) &&
                      question.correctAnswer.includes(option) && (
                        <div className="w-2 h-2 bg-green-600 rounded"></div>
                      )}
                  </div>
                  <span className="text-sm">{option}</span>
                  {Array.isArray(question.correctAnswer) &&
                    question.correctAnswer.includes(option) && (
                      <span className="ml-auto text-green-600 text-sm">✓</span>
                    )}
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return <p className="text-gray-500 text-sm">Unknown question type</p>;
    }
  };

  return (
    <div className="quiz-card">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-medium text-gray-900">
          Question {index + 1}
        </h3>
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
          {question.type.toUpperCase()}
        </span>
      </div>

      <div className="mb-4">
        <p className="text-gray-800 leading-relaxed">{question.question}</p>
      </div>

      {renderQuestionContent()}
    </div>
  );
}
