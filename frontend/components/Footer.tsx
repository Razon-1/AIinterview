export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="container-custom">
        <div className="grid grid-cols-5 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-white mb-4">AI Projects</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">Chatbot Use Cases</a></li>
              <li><a href="#" className="hover:text-blue-400">Build a Loan Approval Classifier</a></li>
              <li><a href="#" className="hover:text-blue-400">Build a Resume Parser Using NLP</a></li>
              <li><a href="#" className="hover:text-blue-400">Semantic Search Using Embedding</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">LLM Tutorials</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">Need Llama</a></li>
              <li><a href="#" className="hover:text-blue-400">Install Llama Chatbot</a></li>
              <li><a href="#" className="hover:text-blue-400">Semantic Search</a></li>
              <li><a href="#" className="hover:text-blue-400">Build MLOPS Pipeline with Groq</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">AI Blogs</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">Building Semantic Search</a></li>
              <li><a href="#" className="hover:text-blue-400">Mastering Deep Learning</a></li>
              <li><a href="#" className="hover:text-blue-400">MLOPS Basics</a></li>
              <li><a href="#" className="hover:text-blue-400">Build Face Recognition System</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">AI Jobs</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">Computer Vision</a></li>
              <li><a href="#" className="hover:text-blue-400">Data Science</a></li>
              <li><a href="#" className="hover:text-blue-400">Gen AI</a></li>
              <li><a href="#" className="hover:text-blue-400">NLP</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Login / Pages</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400">Contact</a></li>
              <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400">About Page</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex items-center justify-between">
          <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center font-bold text-white">
            GURU
          </div>
          <p className="text-sm">© 2025 DataScienceGuru. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
