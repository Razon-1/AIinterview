'use client';

import { useState } from 'react';

interface QuestionProps {
  q: string;
  a: string;
}

interface QuestionAccordionProps {
  questions: QuestionProps[];
  onMarkComplete?: (index: number) => void;
  completedQuestions?: Set<string>;
  level?: string;
}

export default function QuestionAccordion({ 
  questions,
  onMarkComplete,
  completedQuestions = new Set(),
  level = ""
}: QuestionAccordionProps) {
  const [open, setOpen] = useState<number | null>(null);

  const handleMarkClick = (index: number) => {
    onMarkComplete?.(index);
  };

  return (
    <div className="accordion">
      {questions.map((item: any, i: number) => {
        const isCompleted = completedQuestions.has(`${level}-${i}`);
        return (
          <div key={i} className={`accordion-item ${isCompleted ? 'completed' : ''}`}>
            <button 
              className="accordion-button"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="question-number">Q{i + 1}</span>
              <h4 className="question-title">{item.q}</h4>
              <span className="accordion-icon">{open === i ? "−" : "+"}</span>
            </button>

            {open === i && (
              <div className="answer">
                <p>{item.a}</p>
                <button 
                  className={`mark-complete-btn ${isCompleted ? 'completed' : ''}`}
                  onClick={() => handleMarkClick(i)}
                >
                  {isCompleted ? '✓ Completed' : 'Mark as Complete'}
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
