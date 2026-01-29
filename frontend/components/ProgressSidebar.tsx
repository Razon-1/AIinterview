'use client';

import { useEffect, useState } from 'react';
import { getProgress } from '@/lib/api';

interface ProgressSidebarProps {
  categoryId: number;
}

export default function ProgressSidebar({ categoryId }: ProgressSidebarProps) {
  const [progress, setProgress] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, [categoryId]);

  const fetchProgress = async () => {
    try {
      setLoading(true);
      const response = await getProgress(1, categoryId);
      setProgress(response.data.data || response.data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="w-64 bg-white border-r p-4">Loading progress...</div>;
  }

  const completedQuestions = progress?.completed_questions || 0;
  const totalQuestions = progress?.total_questions || 0;
  const percentage = totalQuestions > 0 ? Math.round((completedQuestions / totalQuestions) * 100) : 0;

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4 h-full overflow-y-auto">
      <div className="mb-4">
        <div className="text-sm font-medium text-gray-700 mb-2">Progress</div>
        <div className="text-2xl font-bold text-gray-900 mb-2">
          {completedQuestions}/{totalQuestions} Completed ({percentage}%)
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4">
        <input
          type="text"
          placeholder="Search questions..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="text-xs font-medium text-gray-500 uppercase mb-2">Questions</div>
      </div>
    </div>
  );
}
