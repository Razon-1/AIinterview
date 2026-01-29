'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { interviewData } from '@/data/interviewData';

export default function EditQuestionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const questionId = searchParams.get('id');

  const [formData, setFormData] = useState({
    category: 'nlp',
    level: 'beginner',
    question: '',
    answer: ''
  });

  const [loading, setLoading] = useState(true);
  const categories = Object.keys(interviewData);
  const levels = ['beginner', 'intermediate', 'advanced'];

  useEffect(() => {
    if (questionId) {
      loadQuestion();
    }
  }, [questionId]);

  const loadQuestion = () => {
    const stored = localStorage.getItem('adminQuestions');
    const questions = stored ? JSON.parse(stored) : [];
    const question = questions.find((q: any) => q.id === questionId);

    if (question) {
      setFormData({
        category: question.category,
        level: question.level,
        question: question.question,
        answer: question.answer
      });
    }
    setLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.question.trim() || !formData.answer.trim()) {
      alert('Please fill in both question and answer');
      return;
    }

    const stored = localStorage.getItem('adminQuestions');
    const questions = stored ? JSON.parse(stored) : [];

    const index = questions.findIndex((q: any) => q.id === questionId);
    if (index !== -1) {
      questions[index] = {
        ...questions[index],
        category: formData.category,
        level: formData.level,
        question: formData.question,
        answer: formData.answer
      };
      localStorage.setItem('adminQuestions', JSON.stringify(questions));
      alert('✅ Question updated successfully!');
      router.push('/admin/questions');
    }
  };

  if (loading) {
    return <div className="admin-container"><p>Loading...</p></div>;
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>✏️ Edit Question</h1>
        <Link href="/admin/questions" className="back-link">← Back to Questions</Link>
      </div>

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-group">
          <label>Category:</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Difficulty Level:</label>
          <select
            value={formData.level}
            onChange={(e) => setFormData({ ...formData, level: e.target.value })}
          >
            {levels.map(level => (
              <option key={level} value={level}>
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Question:</label>
          <textarea
            value={formData.question}
            onChange={(e) => setFormData({ ...formData, question: e.target.value })}
            className="form-textarea"
            rows={4}
            required
          />
        </div>

        <div className="form-group">
          <label>Answer:</label>
          <textarea
            value={formData.answer}
            onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
            className="form-textarea"
            rows={8}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-save">
            ✅ Update Question
          </button>
          <Link href="/admin/questions" className="btn-cancel">
            ❌ Cancel
          </Link>
        </div>

        <div className="form-preview">
          <h3>Preview:</h3>
          <div className="preview-box">
            <h4>{formData.question}</h4>
            <p><strong>Answer:</strong> {formData.answer}</p>
          </div>
        </div>
      </form>
    </div>
  );
}
