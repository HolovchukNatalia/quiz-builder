"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { v4 as uuidv4 } from "uuid";
import { quizApi } from "../../lib/api";
import { QuestionType } from "../../types/quiz";

const questionSchema = z.object({
  type: z.enum(["boolean", "input", "checkbox"]),
  question: z.string().min(1, "Question is required"),
  options: z.array(z.string()).optional(),
  correctAnswer: z
    .union([z.string(), z.boolean(), z.array(z.string())])
    .optional(),
});

const quizSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must be less than 200 characters"),
  questions: z
    .array(questionSchema)
    .min(1, "At least one question is required"),
});

type QuizFormData = z.infer<typeof quizSchema>;

export default function CreateQuizPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<QuizFormData>({
    resolver: zodResolver(quizSchema),
    defaultValues: {
      title: "",
      questions: [
        {
          type: "boolean",
          question: "",
          options: [],
          correctAnswer: true,
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const watchedQuestions = watch("questions");

  const addQuestion = () => {
    append({
      type: "boolean",
      question: "",
      options: [],
      correctAnswer: true,
    });
  };

  const removeQuestion = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  const onSubmit = async (data: QuizFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const questionsWithIds = data.questions.map((q) => ({
        ...q,
        id: uuidv4(),
      }));

      const quizData = {
        title: data.title.trim(),
        questions: questionsWithIds,
      };

      await quizApi.createQuiz(quizData);
      router.push("/quizzes");
    } catch (error: any) {
      console.error("Error creating quiz:", error);
      setSubmitError(
        error.response?.data?.error ||
          "Failed to create quiz. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Create New Quiz
        </h1>
        <p className="text-gray-600">
          Build your custom quiz with different question types
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="quiz-card">
          <div>
            <label htmlFor="title" className="form-label">
              Quiz Title *
            </label>
            <input
              {...register("title")}
              type="text"
              id="title"
              className="form-input text-black"
              placeholder="Enter quiz title..."
            />
            {errors.title && (
              <p className="form-error">{errors.title.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Questions</h2>
            <button
              type="button"
              onClick={addQuestion}
              className="button-primary"
            >
              Add Question
            </button>
          </div>

          {fields.map((field, index) => (
            <QuestionForm
              key={field.id}
              index={index}
              register={register}
              watchedQuestions={watchedQuestions}
              errors={errors}
              onRemove={() => removeQuestion(index)}
              canRemove={fields.length > 1}
            />
          ))}
        </div>

        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-800">{submitError}</p>
          </div>
        )}

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.push("/quizzes")}
            className="button-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="button-primary"
          >
            {isSubmitting ? "Creating..." : "Create Quiz"}
          </button>
        </div>
      </form>
    </div>
  );
}

interface QuestionFormProps {
  index: number;
  register: any;
  watchedQuestions: any[];
  errors: any;
  onRemove: () => void;
  canRemove: boolean;
}

function QuestionForm({
  index,
  register,
  watchedQuestions,
  errors,
  onRemove,
  canRemove,
}: QuestionFormProps) {
  const questionType = watchedQuestions[index]?.type as QuestionType;
  const [checkboxOptions, setCheckboxOptions] = useState<string[]>(["", ""]);

  const addCheckboxOption = () => {
    setCheckboxOptions([...checkboxOptions, ""]);
  };

  const removeCheckboxOption = (optionIndex: number) => {
    if (checkboxOptions.length > 2) {
      setCheckboxOptions(checkboxOptions.filter((_, i) => i !== optionIndex));
    }
  };

  const updateCheckboxOption = (optionIndex: number, value: string) => {
    const newOptions = [...checkboxOptions];
    newOptions[optionIndex] = value;
    setCheckboxOptions(newOptions);
  };

  return (
    <div className="quiz-card">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-medium text-black">Question {index + 1}</h3>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            Remove
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="form-label text-black">Question Type</label>
          <select
            {...register(`questions.${index}.type`)}
            className="form-select text-black"
          >
            <option value="boolean">True/False</option>
            <option value="input">Short Text Answer</option>
            <option value="checkbox">Multiple Choice</option>
          </select>
        </div>

        <div>
          <label className="form-label text-black">Question *</label>
          <textarea
            {...register(`questions.${index}.question`)}
            className="form-textarea text-black"
            rows={3}
            placeholder="Enter your question..."
          />
          {errors.questions?.[index]?.question && (
            <p className="form-error">
              {errors.questions[index].question.message}
            </p>
          )}
        </div>

        {questionType === "boolean" && (
          <div>
            <label className="form-label text-black">Correct Answer</label>
            <div className="flex space-x-4 text-black">
              <label className="flex items-center text-black">
                <input
                  {...register(`questions.${index}.correctAnswer`)}
                  type="radio"
                  value="true"
                  className="mr-2"
                />
                True
              </label>
              <label className="flex items-center text-black">
                <input
                  {...register(`questions.${index}.correctAnswer`)}
                  type="radio"
                  value="false"
                  className="mr-2"
                />
                False
              </label>
            </div>
          </div>
        )}

        {questionType === "input" && (
          <div>
            <label className="form-label text-black">Expected Answer</label>
            <input
              {...register(`questions.${index}.correctAnswer`)}
              type="text"
              className="form-input text-black"
              placeholder="Enter expected answer..."
            />
          </div>
        )}

        {questionType === "checkbox" && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="form-label text-black">Options</label>
              <button
                type="button"
                onClick={addCheckboxOption}
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                Add Option
              </button>
            </div>
            <div className="space-y-2">
              {checkboxOptions.map((option, optionIndex) => (
                <div key={optionIndex} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) =>
                      updateCheckboxOption(optionIndex, e.target.value)
                    }
                    className="form-input flex-1 text-black"
                    placeholder={`Option ${optionIndex + 1}`}
                  />
                  {checkboxOptions.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeCheckboxOption(optionIndex)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
            <input
              {...register(`questions.${index}.options`)}
              type="hidden"
              value={JSON.stringify(
                checkboxOptions.filter((opt) => opt.trim())
              )}
            />
          </div>
        )}
      </div>
    </div>
  );
}
