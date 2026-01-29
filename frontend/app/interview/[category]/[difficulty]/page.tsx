'use client';

import { useEffect, useState } from 'react';
import { getQuestions } from '@/lib/api';
import QuestionAccordion from '@/components/QuestionAccordion';
import ProgressSidebar from '@/components/ProgressSidebar';

interface PageParams {
  params: {
    category: string;
    difficulty: string;
  };
}

const DIFFICULTY_LEVELS = [
  { id: 1, name: 'Beginner' },
  { id: 2, name: 'Intermediate' },
  { id: 3, name: 'Advanced' },
];

export default function InterviewPage({ params }: PageParams) {
  const categoryId = parseInt(params.category);
  const difficultyId = parseInt(params.difficulty);

  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categoryName, setCategoryName] = useState('');

  useEffect(() => {
    fetchQuestions();
    fetchCategoryName();
  }, [categoryId, difficultyId]);

  const fetchCategoryName = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/categories/${categoryId}`);
      const data = await response.json();
      setCategoryName(data.name || 'Interview Questions');
    } catch (err) {
      console.error('Error fetching category:', err);
    }
  };

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const response = await getQuestions(categoryId, difficultyId);
      const data = Array.isArray(response.data) ? response.data : response.data.data || [];
      setQuestions(data);
      setError('');
    } catch (err: any) {
      setError('Failed to load questions');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <ProgressSidebar categoryId={categoryId} />

      {/* Main Content */}
      <div className="flex-1 bg-white">
        <div className="container-custom py-8">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-600 mb-6">
            <a href="/" className="hover:text-blue-600">Home</a>
            {' / '}
            <a href="/" className="hover:text-blue-600">AI Interview</a>
            {' / '}
            <span>{categoryName}</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900 mb-8">{categoryName}</h1>

          {/* Difficulty Tabs */}
          <div className="flex gap-4 mb-8">
            {DIFFICULTY_LEVELS.map((level) => (
              <a
                key={level.id}
                href={`/interview/${categoryId}/${level.id}`}
                className={`px-6 py-3 rounded-lg font-medium transition ${
                  difficultyId === level.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {level.name}
              </a>
            ))}
          </div>

          {/* Questions */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading questions...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-600">
              {error}
            </div>
          ) : questions.length === 0 ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-600">
              No questions available for this category and difficulty level.
            </div>
          ) : (
            <div className="space-y-4">
              {questions.map((question) => (
                <QuestionAccordion key={question.id} question={question} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
