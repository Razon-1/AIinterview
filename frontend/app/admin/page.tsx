'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalQuestions: 0,
    categories: 8,
    difficulty: 3
  });

  useEffect(() => {
    // Count questions from localStorage
    const questions = localStorage.getItem('adminQuestions');
    const count = questions ? JSON.parse(questions).length : 0;
    setStats(prev => ({ ...prev, totalQuestions: count }));
  }, []);

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>⚙️ Admin Panel</h1>
        <Link href="/" className="back-link">← Back to Home</Link>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Questions</h3>
          <p className="stat-number">{stats.totalQuestions}</p>
        </div>
        <div className="stat-card">
          <h3>Categories</h3>
          <p className="stat-number">{stats.categories}</p>
        </div>
        <div className="stat-card">
          <h3>Difficulty Levels</h3>
          <p className="stat-number">{stats.difficulty}</p>
        </div>
      </div>

      <div className="admin-menu">
        <h2>Management</h2>
        <Link href="/admin/categories" className="admin-btn primary">
          🏷️ Manage Categories
        </Link>
        <Link href="/admin/questions" className="admin-btn primary">
          📋 Manage Questions & Answers
        </Link>
      </div>

      <div className="admin-info">
        <h2>Features</h2>
        <ul>
          <li>✅ Add new questions with answers</li>
          <li>✅ Edit existing questions and answers</li>
          <li>✅ Delete questions</li>
          <li>✅ Organize by category and difficulty</li>
          <li>✅ Real-time data management</li>
        </ul>
      </div>
    </div>
  );
}
