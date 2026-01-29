'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface DifficultyLevel {
  id: number;
  name: string;
}

export default function AddQuestionPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    category_id: '1',
    difficulty_level_id: '1',
    question: '',
    answer: '',
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [difficulties, setDifficulties] = useState<DifficultyLevel[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Load categories
        try {
          const catRes = await api.get('/categories');
          console.log('Categories response:', catRes.data);
          const catData = Array.isArray(catRes.data) ? catRes.data : (catRes.data?.data || []);
          console.log('Parsed categories:', catData);
          setCategories(catData);
          if (catData.length > 0) {
            setFormData(prev => ({ ...prev, category_id: catData[0].id.toString() }));
          }
        } catch (catError) {
          console.error('Error loading categories:', catError);
          setCategories([]);
        }
        
        // Load difficulty levels
        try {
          const diffRes = await api.get('/difficulty-levels');
          console.log('Difficulties response:', diffRes.data);
          const diffData = Array.isArray(diffRes.data) ? diffRes.data : (diffRes.data?.data || []);
          console.log('Parsed difficulties:', diffData);
          setDifficulties(diffData);
          if (diffData.length > 0) {
            setFormData(prev => ({ ...prev, difficulty_level_id: diffData[0].id.toString() }));
          }
        } catch (diffError) {
          console.error('Error loading difficulty levels:', diffError);
          // Use fallback difficulty levels
          const fallbackDifficulties = [
            { id: 1, name: 'Beginner' },
            { id: 2, name: 'Intermediate' },
            { id: 3, name: 'Advanced' }
          ];
          setDifficulties(fallbackDifficulties);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.question.trim()) {
      alert('Please fill in the question');
      return;
    }

    if (!formData.answer.trim()) {
      alert('Please fill in the answer');
      return;
    }

    try {
      setSubmitting(true);
      
      const payload = {
        question_text: formData.question,
        answer_text: formData.answer,
        category_id: parseInt(formData.category_id),
        difficulty_level_id: parseInt(formData.difficulty_level_id),
      };
      
      console.log('Submitting payload:', payload);
      
      // Add new question with correct field names
      const response = await api.post('/questions', payload);
      console.log('Response:', response.data);

      alert('✅ Question added successfully!');
      router.push('/admin/questions');
    } catch (error: any) {
      console.error('Full error:', error);
      
      // Try to get a meaningful error message
      let errorMessage = 'Failed to add question';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.errors) {
        // Laravel validation errors
        const errors = error.response.data.errors;
        errorMessage = Object.values(errors).flat().join('\n');
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      alert(`Error: ${errorMessage}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-container">
        <p>Loading categories...</p>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="admin-container">
        <h1>⚠️ Error Loading Categories</h1>
        <p>No categories found in the database.</p>
        <p>Please ensure the backend API is running at http://127.0.0.1:8000</p>
        <Link href="/admin/questions" className="back-link">← Back to Questions</Link>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>➕ Add New Question</h1>
        <Link href="/admin/questions" className="back-link">← Back to Questions</Link>
      </div>

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-group">
          <label>Category:</label>
          <select
            value={formData.category_id}
            onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
          >
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Difficulty Level:</label>
          <select
            value={formData.difficulty_level_id}
            onChange={(e) => setFormData({ ...formData, difficulty_level_id: e.target.value })}
          >
            {difficulties.map(diff => (
              <option key={diff.id} value={diff.id}>
                {diff.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Question:</label>
          <textarea
            placeholder="Enter the interview question"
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
            placeholder="Enter the detailed answer"
            value={formData.answer}
            onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
            className="form-textarea"
            rows={8}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" disabled={submitting} className="btn-save">
            {submitting ? '⏳ Adding...' : '✅ Add Question'}
          </button>
          <Link href="/admin/questions" className="btn-cancel">
            ❌ Cancel
          </Link>
        </div>

        <div className="form-preview">
          <h3>Preview:</h3>
          <div className="preview-box">
            <h4>{formData.question || 'Question will appear here...'}</h4>
            <p><strong>Answer:</strong> {formData.answer || 'Answer will appear here...'}</p>
          </div>
        </div>
      </form>
    </div>
  );
}
