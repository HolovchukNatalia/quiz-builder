import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Welcome to Quiz Builder
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Create engaging quizzes with multiple question types, manage your quiz
          collection, and share them with others.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/create"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Create New Quiz
          </Link>
          <Link
            href="/quizzes"
            className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            View All Quizzes
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        <div className="text-center p-6 bg-white rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold mb-2">Create Quizzes</h3>
          <p className="text-gray-600">
            Build quizzes with boolean, input, and multiple choice questions
          </p>
        </div>

        <div className="text-center p-6 bg-white rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold mb-2">Manage Collection</h3>
          <p className="text-gray-600">
            View, organize, and delete your quiz collection easily
          </p>
        </div>

        <div className="text-center p-6 bg-white rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold mb-2">Review Structure</h3>
          <p className="text-gray-600">
            Preview your quizzes and their question structure
          </p>
        </div>
      </div>
    </div>
  );
}
