export default function QuestionSidebar({ 
  questions, 
  completedCount = 0,
  completedQuestions = new Set(),
  level = ""
}: any) {
  const total = questions.length;
  const percentage = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return (
    <aside className="sidebar">
      <h3>Questions</h3>
      <p className="progress-text">{completedCount}/{total} Completed ({percentage}%)</p>

      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <ul className="question-list">
        {questions.map((q: any, i: number) => {
          const isCompleted = completedQuestions.has(`${level}-${i}`);
          return (
            <li 
              key={i} 
              className={`question-item ${isCompleted ? 'completed' : ''}`}
            >
              <span className="q-number">{i + 1}.</span>
              <span className="q-text">{q.q}</span>
              {isCompleted && <span className="checkmark">✓</span>}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
