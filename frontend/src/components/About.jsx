export default function About() {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-3xl font-bold mb-4 text-center">About Fake News Detector</h1>
      
      <p className="text-gray-700 mb-4">
        The Fake News Detector is an intelligent web application designed to help users quickly analyze news headlines or articles and determine if they are real, fake, or uncertain.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">✨ Why we built it</h2>
      <p className="text-gray-700 mb-4">
        In the age of social media, misinformation spreads rapidly. Our goal is to build a simple yet powerful tool that anyone can use to check the credibility of the information they see online.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">⚙️ How it works</h2>
      <p className="text-gray-700 mb-4">
        The app uses a machine learning model running on the backend via <strong>Ollama</strong>. When a user submits text, the backend analyzes it and returns a prediction: <em>real</em>, <em>fake</em>, or <em>uncertain</em>.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">🛠 Technologies used</h2>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>React.js & React Router (frontend)</li>
        <li>Flask (backend)</li>
        <li>Ollama language model for text analysis</li>
        <li>Tailwind CSS for styling</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">👥 Meet the team</h2>
      <p className="text-gray-700 mb-4">
        This project was created by passionate developers and AI enthusiasts who care about fighting misinformation.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">📞 Contact us</h2>
      <p className="text-gray-700">
        Have suggestions or questions? Reach out at <a href="mailto:contact@fakenewsdetector.com" className="text-blue-600 hover:underline">contact@fakenewsdetector.com</a>.
      </p>
    </div>
  );
}
