export default function HowItWorks() {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-3xl font-bold mb-4 text-center">How It Works</h1>

      <p className="text-gray-700 mb-4">
        The Fake News Detector is built to make fact-checking fast and simple for everyone. Here’s what happens when you use our tool:
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">🔍 Step 1: You submit your text</h2>
      <p className="text-gray-700 mb-4">
        Paste a news headline, article snippet, or any text into the checker and click <strong>“Check Now.”</strong>
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">⚙️ Step 2: The AI processes your text</h2>
      <p className="text-gray-700 mb-4">
        Your text is securely sent to our backend server, which uses a language model (via <strong>Ollama</strong>) trained to analyze credibility and patterns common in fake or real news.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">💡 Step 3: Get a clear answer</h2>
      <p className="text-gray-700 mb-4">
        In just a few seconds, the AI returns one of three predictions:
      </p>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li><strong>Real</strong>: Likely credible</li>
        <li><strong>Fake</strong>: Likely false or misleading</li>
        <li><strong>Uncertain</strong>: AI couldn’t confidently decide</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">🔒 Privacy & security</h2>
      <p className="text-gray-700 mb-4">
        We do not store or share your submitted text. Everything you check is analyzed instantly and securely.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">⚡ Technologies behind the scenes</h2>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>React.js frontend with modern design</li>
        <li>Flask backend API</li>
        <li>Ollama language model for text analysis</li>
        <li>Tailwind CSS for styling</li>
      </ul>

      <p className="text-gray-700">
        This combination allows us to deliver fast, clear, and helpful results with a user-friendly interface.
      </p>
    </div>
  );
}
