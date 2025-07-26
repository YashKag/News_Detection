import { useState } from 'react';
import axios from 'axios';

export default function NewsChecker() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    console.log('📦 handleCheck called, input =', input);
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post('http://127.0.0.1:5000/predict_ollama', { text: input });
      console.log('✅ Backend response:', response.data);

      if (response.data && response.data.prediction) {
        setResult(response.data.prediction);
      } else {
        setResult('❓ Backend responded but no prediction field');
      }
    } catch (error) {
      console.error('🔥 Error contacting backend:', error);
      setResult('Error contacting backend');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const newText = e.target.value;
    setInput(newText);
    if (newText.trim() === '') {
      setResult(null);
    }
  };

  return (
    <div className="p-4 border rounded bg-white">
      <div className="flex items-center mb-4">
        <span className="text-2xl mr-3">🔍</span>
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">Analyze News Article</h2>
      </div>

      <textarea
        className="w-full p-4 border border-gray-300 rounded-lg resize-y transition-shadow duration-300 glowing-border focus:ring-blue-500"
        rows="5"
        placeholder="Paste a news headline or the full text here..."
        value={input}
        onChange={handleInputChange}
        disabled={loading}
      />

      <button
        onClick={handleCheck}
        disabled={loading || !input.trim()}
        className="w-full mt-4 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing...
          </div>
        ) : (
          'Check Now'
        )}
      </button>

      <div className="mt-4">
        {result ? (
          <p className="text-lg">
            ✅ <strong>Analysis result:</strong> This news is <span className="font-semibold">{result}</span>.
          </p>
        ) : (
          <p className="text-gray-500">No result yet. Enter text and click "Check Now".</p>
        )}
      </div>

    </div>
  );
}
