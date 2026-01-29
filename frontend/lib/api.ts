import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Categories
export const getCategories = () => api.get('/categories');
export const getCategory = (id: number) => api.get(`/categories/${id}`);

// Questions
export const getQuestions = (categoryId: number, difficultyId: number) =>
  api.get(`/questions?category_id=${categoryId}&difficulty_id=${difficultyId}`);

export const getQuestion = (id: number) => api.get(`/questions/${id}`);

// Progress
export const markCompleted = (userId: number, questionId: number) =>
  api.post('/progress', { user_id: userId, interview_question_id: questionId });

export const getProgress = (userId: number, categoryId: number) =>
  api.get(`/progress/${userId}/${categoryId}`);

export const getUserProgress = (userId: number) =>
  api.get(`/progress/user/${userId}`);
