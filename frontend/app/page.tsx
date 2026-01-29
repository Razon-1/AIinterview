"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { api } from "@/lib/api";

interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
}

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch categories from API
        const catRes = await api.get("/categories");
        console.log("API Response:", catRes.data);
        
        // Laravel returns array directly, not wrapped in data property
        const fetchedCategories = Array.isArray(catRes.data) ? catRes.data : (catRes.data?.data || []);
        console.log("Fetched Categories:", fetchedCategories);
        
        setCategories(fetchedCategories);
      } catch (error) {
        console.error("Error fetching categories:", error);
        // Fallback to default categories
        setCategories([
          { id: 1, name: "Natural Language Processing", slug: "nlp", description: "75 Interview Questions" },
          { id: 2, name: "Machine Learning", slug: "ml", description: "75 Interview Questions" },
          { id: 3, name: "Deep Learning", slug: "dl", description: "75 Interview Questions" },
          { id: 4, name: "Computer Vision", slug: "cv", description: "75 Interview Questions" },
          { id: 5, name: "Generative AI", slug: "genai", description: "75 Interview Questions" },
          { id: 6, name: "LLM", slug: "llm", description: "75 Interview Questions" },
          { id: 7, name: "RAG", slug: "rag", description: "75 Interview Questions" },
          { id: 8, name: "FASS", slug: "fass", description: "75 Interview Questions" },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <main className="container">
      {/* Admin Link */}
      <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
        <Link href="/admin" style={{ color: '#3b82f6', fontSize: '14px', fontWeight: '500', textDecoration: 'none' }}>
          🔧 Admin Panel
        </Link>
      </div>

      <h1 className="title">AI Interview Questions & Answers</h1>
      <p className="subtitle">
        Prepare for AI/ML interviews with interview questions across {categories.length} categories.
        Select a category to get started!
      </p>

      {loading ? (
        <div className="grid">
          <p>Loading categories...</p>
        </div>
      ) : (
        <div className="grid">
          {categories.map((cat: any) => (
            <Link key={cat.slug} href={`/ai-interview/${cat.slug}`} className="card">
              <h3>{cat.name}</h3>
              <span className="question-count">({cat.description})</span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
