'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const CATEGORIES = ['NLP', 'ML', 'DL', 'CV', 'GenAI', 'LLM', 'RAG', 'FASS'];
const DIFFICULTIES = ['beginner', 'intermediate', 'advanced'];

interface Question {
  id: number;
  question_text: string;
  answer_text: string;
  category: string;
  difficulty: string;
}

export default function EditQuestion({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    question_text: '',
    answer_text: '',
    category: 'NLP',
    difficulty: 'beginner',
  });

  useEffect(() => {
    fetchQuestion();
  }, [params.id]);

  const fetchQuestion = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/questions/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        const q = data.data;
        setFormData({
          question_text: q.question_text,
          answer_text: q.answer_text,
          category: q.category || 'NLP',
          difficulty: q.difficulty || 'beginner',
        });
      } else {
        setError('Question not found');
      }
    } catch (err) {
      setError('Failed to load question');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/questions/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question_text: formData.question_text,
          answer_text: formData.answer_text,
          category_id: 1,
          difficulty_level_id: DIFFICULTIES.indexOf(formData.difficulty) + 1,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      alert('Question updated successfully!');
      router.push('/admin');
    } catch (err) {
      setError(`Failed to update question: ${err instanceof Error ? err.message : 'Unknown error'}`);
      console.error('Error:', err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-container">
        <div className="loading-text">Loading question...</div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="form-header">
        <h1>Edit Question #{params.id}</h1>
        <Link href="/admin" className="btn-secondary">← Back to Dashboard</Link>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="question-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="question_text">Question *</label>
            <textarea
              id="question_text"
              name="question_text"
              value={formData.question_text}
              onChange={handleChange}
              placeholder="Enter the interview question..."
              required
              rows={3}
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label htmlFor="answer_text">Answer *</label>
            <textarea
              id="answer_text"
              name="answer_text"
              value={formData.answer_text}
              onChange={handleChange}
              placeholder="Enter the detailed answer..."
              required
              rows={6}
              className="form-textarea"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-select"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="difficulty">Difficulty Level *</label>
              <select
                id="difficulty"
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="form-select"
              >
                {DIFFICULTIES.map(diff => (
                  <option key={diff} value={diff}>
                    {diff.charAt(0).toUpperCase() + diff.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : 'Update Question'}
            </button>
            <Link href="/admin" className="btn-secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
