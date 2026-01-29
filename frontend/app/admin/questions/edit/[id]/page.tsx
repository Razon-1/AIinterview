'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export default function EditQuestion({ params }: any) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    question: '',
    answer: '',
  });
  const [category, setCategory] = useState<any>(null);
  const [difficulty, setDifficulty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadQuestion = async () => {
      try {
        setLoading(true);
        const questionId = parseInt(params.id);
        
        // Fetch the question
        const qRes = await api.get(`/questions/${questionId}`);
        const questionData = qRes.data.data || qRes.data;
        
        setFormData({
          question: questionData.question,
          answer: questionData.answers?.[0]?.answer || '',
        });

        // Fetch categories to get the name
        const catRes = await api.get(`/categories/${questionData.category_id}`);
        const catData = catRes.data.data || catRes.data;
        setCategory(catData);

        // Fetch difficulty levels to get the name
        const diffRes = await api.get('/difficulty-levels');
        const diffData = Array.isArray(diffRes.data) ? diffRes.data : (diffRes.data?.data || []);
        const diffLevel = diffData.find((d: any) => d.id === questionData.difficulty_level_id);
        setDifficulty(diffLevel);
      } catch (error) {
        console.error('Error loading question:', error);
        alert('Failed to load question');
        router.push('/admin/questions');
      } finally {
        setLoading(false);
      }
    };

    loadQuestion();
  }, [params.id, router]);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    
    if (!formData.question || !formData.answer) {
      alert('Please fill in all fields');
      return;
    }

    try {
      setSubmitting(true);
      const questionId = parseInt(params.id);
      
      // Update question with correct field names
      await api.put(`/questions/${questionId}`, {
        question_text: formData.question,
        answer_text: formData.answer,
      });

      alert('Question updated successfully!');
      router.push('/admin/questions');
    } catch (error) {
      console.error('Error updating question:', error);
      alert('Failed to update question');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>✏️ Edit Question</h1>
        <Link href="/admin/questions" className="admin-btn btn-secondary">← Back</Link>
      </div>

      {loading ? (
        <p>Loading question...</p>
      ) : (
        <div className="admin-section">
          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input
                id="category"
                name="category"
                type="text"
                value={category?.name || ''}
                disabled
                className="disabled-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="level">Difficulty Level</label>
              <input
                id="level"
                name="level"
                type="text"
                value={difficulty?.name || ''}
                disabled
                className="disabled-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="question">Question *</label>
              <input
                id="question"
                name="question"
                type="text"
                value={formData.question}
                onChange={handleChange}
                placeholder="Enter the question"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="answer">Answer *</label>
              <textarea
                id="answer"
                name="answer"
                value={formData.answer}
                onChange={handleChange}
                placeholder="Enter the detailed answer"
                rows={8}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" disabled={submitting} className="admin-btn btn-success">
                {submitting ? '⏳ Updating...' : '✅ Update Question'}
              </button>
              <Link href="/admin/questions" className="admin-btn btn-secondary">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
