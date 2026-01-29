'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

interface Question {
  id: number;
  question: string;
  category_id: number;
  difficulty_level_id: number;
  subcategory: string;
  answers: Array<{ answer: string }>;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface DifficultyLevel {
  id: number;
  name: string;
}

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [difficulties, setDifficulties] = useState<DifficultyLevel[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('1');
  const [selectedLevel, setSelectedLevel] = useState<string>('1');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load categories
      const catRes = await api.get('/categories');
      const catData = Array.isArray(catRes.data) ? catRes.data : (catRes.data?.data || []);
      setCategories(catData);
      if (catData.length > 0) {
        setSelectedCategory(catData[0].id.toString());
      }
      
      // Load difficulty levels
      const diffRes = await api.get('/difficulty-levels');
      const diffData = Array.isArray(diffRes.data) ? diffRes.data : (diffRes.data?.data || []);
      setDifficulties(diffData.length > 0 ? diffData : [
        { id: 1, name: 'Beginner' },
        { id: 2, name: 'Intermediate' },
        { id: 3, name: 'Advanced' }
      ]);
      
      // Load questions
      const qRes = await api.get('/questions');
      const qData = Array.isArray(qRes.data) ? qRes.data : (qRes.data?.data || []);
      setQuestions(qData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteQuestion = async (id: number) => {
    if (!confirm('Are you sure you want to delete this question?')) return;
    
    try {
      await api.delete(`/questions/${id}`);
      alert('Question deleted successfully!');
      await loadData();
    } catch (error) {
      console.error('Error deleting question:', error);
      alert('Failed to delete question');
    }
  };

  const getFilteredQuestions = () => {
    return questions.filter(q => 
      q.category_id === parseInt(selectedCategory) &&
      q.difficulty_level_id === parseInt(selectedLevel)
    );
  };

  const filteredQuestions = getFilteredQuestions();
  const categoryName = categories.find(c => c.id === parseInt(selectedCategory))?.name || 'Select Category';
  const levelName = difficulties.find(d => d.id === parseInt(selectedLevel))?.name || 'Select Level';

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div>
          <h1>📋 Manage Questions & Answers</h1>
          <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
            Total Questions: <strong>{questions.length}</strong>
          </p>
        </div>
        <Link href="/admin" className="back-link">← Back to Admin</Link>
      </div>

      {loading ? (
        <p>Loading questions...</p>
      ) : (
        <>
          <div className="admin-filters">
            <div className="filter-group">
              <label>Category:</label>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Level:</label>
              <select 
                value={selectedLevel} 
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="filter-select"
              >
                {difficulties.map(diff => (
                  <option key={diff.id} value={diff.id}>
                    {diff.name}
                  </option>
                ))}
              </select>
            </div>

            <Link href="/admin/questions/add" className="admin-btn primary">
              ➕ Add New Question
            </Link>
          </div>

          <div className="admin-table-container">
            <h2>{categoryName} - {levelName} ({filteredQuestions.length})</h2>
            
            {filteredQuestions.length === 0 ? (
              <p className="empty-state">No questions found. <Link href="/admin/questions/add">Add one now</Link></p>
            ) : (
              <div className="questions-list">
                {filteredQuestions.map((q) => (
                  <div 
                    key={q.id} 
                    className="question-card"
                    style={{ 
                      backgroundColor: '#ffffff',
                      borderLeft: '4px solid #3b82f6'
                    }}
                  >
                    {/* Question Header */}
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      justifyContent: 'space-between', 
                      marginBottom: '12px',
                      gap: '12px'
                    }}>
                      <h3 style={{ 
                        margin: 0, 
                        fontSize: '16px', 
                        fontWeight: '600',
                        color: '#111827',
                        flex: 1
                      }}>
                        {q.question}
                      </h3>
                    </div>

                    {/* Answer Section */}
                    <div style={{ 
                      backgroundColor: '#f0f9ff',
                      padding: '12px',
                      borderRadius: '6px',
                      marginBottom: '12px',
                      borderLeft: '3px solid #3b82f6'
                    }}>
                      <p style={{ 
                        margin: 0, 
                        fontSize: '13px', 
                        lineHeight: '1.6',
                        color: '#374151'
                      }}>
                        <strong style={{ color: '#1e40af' }}>Answer:</strong> {q.answers?.[0]?.answer || 'No answer provided'}
                      </p>
                    </div>

                    {q.subcategory && (
                      <p style={{ margin: '5px 0', fontSize: '12px', color: '#6b7280' }}>
                        <strong>Topic:</strong> {q.subcategory}
                      </p>
                    )}

                    {/* Actions Footer */}
                    <div style={{ 
                      display: 'flex', 
                      gap: '8px',
                      paddingTop: '8px',
                      borderTop: '1px solid #bfdbfe'
                    }}>
                      <Link 
                        href={`/admin/questions/edit/${q.id}`} 
                        className="btn-edit"
                        style={{ padding: '6px 12px', fontSize: '13px', flex: 1, textAlign: 'center' }}
                      >
                        ✏️ Edit
                      </Link>
                      <button 
                        onClick={() => deleteQuestion(q.id)} 
                        className="btn-delete"
                        style={{ padding: '6px 12px', fontSize: '13px', flex: 1 }}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
