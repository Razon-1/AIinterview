"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import LevelTabs from "@/components/LevelTabs";
import QuestionSidebar from "@/components/QuestionSidebar";
import QuestionAccordion from "@/components/QuestionAccordion";
import Link from "next/link";

interface Question {
  id: number;
  question: string;
  category_id: number;
  difficulty_level_id: number;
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

export default function CategoryPage({ params }: any) {
  const [level, setLevel] = useState<"beginner" | "intermediate" | "advanced">("beginner");
  const [completedQuestions, setCompletedQuestions] = useState<Set<string>>(new Set());
  const [questions, setQuestions] = useState<any[]>([]);
  const [category, setCategory] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Map category slug to ID
  const categoryMap: Record<string, number> = {
    nlp: 1,
    ml: 2,
    dl: 3,
    cv: 4,
    genai: 5,
    llm: 6,
    rag: 7,
    fass: 8
  };

  // Map level to difficulty ID
  const difficultyMap: Record<string, number> = {
    beginner: 1,
    intermediate: 2,
    advanced: 3
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const categoryId = categoryMap[params.category];
        
        if (!categoryId) {
          setError("Category not found");
          setLoading(false);
          return;
        }

        // Fetch category with questions
        const catRes = await api.get(`/categories/${categoryId}`);
        console.log("Category response:", catRes.data);
        
        // Handle different response formats
        const categoryData = catRes.data.data || catRes.data;
        setCategory(categoryData);

        // Questions are loaded with category via relationships
        const questionsData = categoryData.questions || [];
        setQuestions(questionsData);
        setError(null);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load questions");
        setQuestions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [params.category]);

  if (loading) {
    return (
      <div className="container">
        <h1>Loading...</h1>
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="container">
        <h1>Category not found</h1>
        <Link href="/ai-interview">← Back to Categories</Link>
      </div>
    );
  }

  // Filter questions by difficulty level
  const levelId = difficultyMap[level];
  const filteredQuestions = questions
    .filter((q: any) => q.difficulty_level_id === levelId)
    .map((q: any) => ({
      id: q.id,
      q: q.question,
      a: q.answers && q.answers.length > 0 ? q.answers[0].answer : "No answer provided",
      source: "database"
    }));

  const handleMarkComplete = (questionIndex: number) => {
    const key = `${level}-${questionIndex}`;
    const newCompleted = new Set(completedQuestions);
    if (newCompleted.has(key)) {
      newCompleted.delete(key);
    } else {
      newCompleted.add(key);
    }
    setCompletedQuestions(newCompleted);
  };

  // Count completed questions for current level
  const completedCount = Array.from(completedQuestions).filter((key) =>
    key.startsWith(`${level}-`)
  ).length;

  return (
    <main className="container">
      <div className="breadcrumb">
        <Link href="/ai-interview">Home</Link> / AI Interview / {category.name}
      </div>

      <div className="category-header">
        <div>
          <h1>{category.name}</h1>
          <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
            Total Questions: <strong>{filteredQuestions.length}</strong>
          </p>
        </div>
        <Link href="/ai-interview" className="back-link">← Back to Categories</Link>
      </div>

      <LevelTabs level={level} setLevel={setLevel} />

      <div className="layout">
        <QuestionSidebar 
          questions={filteredQuestions} 
          completedCount={completedCount}
          completedQuestions={completedQuestions}
          level={level}
        />
        <QuestionAccordion 
          questions={filteredQuestions}
          onMarkComplete={handleMarkComplete}
          completedQuestions={completedQuestions}
          level={level}
        />
      </div>
    </main>
  );
}
