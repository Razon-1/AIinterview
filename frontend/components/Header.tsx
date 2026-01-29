export default function Header() {
  return (
    <header className="bg-gray-900 text-white">
      <nav className="container-custom py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center font-bold">
            GURU
          </div>
          <span className="text-xl font-bold">Interview Prep</span>
        </div>
        <div className="flex gap-6">
          <a href="/" className="hover:text-blue-400">Home</a>
          <a href="/ai-interview" className="hover:text-blue-400">AI Interview</a>
          <a href="#" className="hover:text-blue-400">AI Projects</a>
          <a href="#" className="hover:text-blue-400">AI Blogs</a>
          <a href="/admin" className="hover:text-green-400 font-semibold">Admin</a>
        </div>
        <input
          type="text"
          placeholder="Search"
          className="px-4 py-2 rounded-full bg-gray-800 text-white placeholder-gray-400 w-40"
        />
      </nav>
    </header>
  );
}
