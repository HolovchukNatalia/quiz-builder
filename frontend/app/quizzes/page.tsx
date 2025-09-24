"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { quizApi } from "../../lib/api";
import { QuizListItem } from "../../types/quiz";

export default function QuizzesPage() {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await quizApi.getAllQuizzes();
      setQuizzes(data);
    } catch (err: any) {
      console.error("Error fetching quizzes:", err);
      setError("Failed to load quizzes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      setDeletingId(id);
      await quizApi.deleteQuiz(id);
      setQuizzes(quizzes.filter((quiz) => quiz._id !== id));
    } catch (err: any) {
      console.error("Error deleting quiz:", err);
      alert("Failed to delete quiz. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading quizzes...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-md p-6 mb-8">
          <div className="flex items-center">
            <div className="text-red-400 mr-3">⚠️</div>
            <div>
              <h3 className="text-red-800 font-semibold">
                Error Loading Quizzes
              </h3>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
          <button onClick={fetchQuizzes} className="mt-4 button-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">All Quizzes</h1>
          <p className="text-gray-600">
            {quizzes.length} {quizzes.length === 1 ? "quiz" : "quizzes"} found
          </p>
        </div>
        <Link href="/create" className="button-primary">
          Create New Quiz
        </Link>
      </div>

      {quizzes.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz._id}
              quiz={quiz}
              onDelete={handleDelete}
              isDeleting={deletingId === quiz._id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-16">
      <div className="text-6xl mb-4">📝</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        No quizzes yet
      </h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        Get started by creating your first quiz. You can add different types of
        questions and share it with others.
      </p>
      <Link href="/create" className="button-primary">
        Create Your First Quiz
      </Link>
    </div>
  );
}

interface QuizCardProps {
  quiz: QuizListItem;
  onDelete: (id: string, title: string) => Promise<void>;
  isDeleting: boolean;
}

function QuizCard({ quiz, onDelete, isDeleting }: QuizCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="quiz-card group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <Link
            href={`/quizzes/${quiz._id}`}
            className="block group-hover:text-blue-600 transition-colors"
          >
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {quiz.title}
            </h3>
          </Link>
          <p className="text-sm text-gray-500 mt-1">
            {quiz.questionsCount}{" "}
            {quiz.questionsCount === 1 ? "question" : "questions"}
          </p>
        </div>

        <button
          onClick={() => onDelete(quiz._id, quiz.title)}
          disabled={isDeleting}
          className="text-red-400 hover:text-red-600 transition-colors p-1 rounded disabled:opacity-50"
          title="Delete quiz"
        >
          {isDeleting ? (
            <div className="animate-spin w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full"></div>
          ) : (
            "🗑️"
          )}
        </button>
      </div>

      <div className="text-sm text-gray-500 mb-4">
        <p>Created: {formatDate(quiz.createdAt)}</p>
        {quiz.updatedAt !== quiz.createdAt && (
          <p>Updated: {formatDate(quiz.updatedAt)}</p>
        )}
      </div>

      <div className="flex space-x-2">
        <Link
          href={`/quizzes/${quiz._id}`}
          className="flex-1 text-center bg-blue-50 text-blue-700 py-2 px-3 rounded-md text-sm font-medium hover:bg-blue-100 transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
