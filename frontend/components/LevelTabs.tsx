export default function LevelTabs({ level, setLevel }: any) {
  return (
    <div className="tabs">
      {["beginner", "intermediate", "advanced"].map((l) => (
        <button
          key={l}
          className={`tab-button ${level === l ? "active" : ""}`}
          onClick={() => setLevel(l)}
        >
          {l.charAt(0).toUpperCase() + l.slice(1)}
        </button>
      ))}
    </div>
  );
}
