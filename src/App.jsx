import React, { useState } from 'react';

const SURPRISE_PROMPTS = [
  "Cyberpunk neon monastery nestled inside a giant glowing quartz crystal, 8k resolution, cinematic lighting",
  "A majestic astronaut riding a white horse on the rings of Saturn, surrealism, deep space photography",
  "Futuristic bioluminescent rainforest with floating jellyfish-like spirits, synthwave color palette",
  "Quantum supercomputer core made of pure liquid light, intricate holographic UI floating around it"
];

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');

  const dimensions = {
    '1:1': { w: 1024, h: 1024 },
    '16:9': { w: 1024, h: 576 },
    '9:16': { w: 576, h: 1024 }
  };

  const handleSurpriseMe = () => {
    const randomIndex = Math.floor(Math.random() * SURPRISE_PROMPTS.length);
    setPrompt(SURPRISE_PROMPTS[randomIndex]);
  };

  const generateImage = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError('');
    
    try {
      const { w, h } = dimensions[aspectRatio];
      const encodedPrompt = encodeURIComponent(prompt);
      const seed = Math.floor(Math.random() * 1000000);
      const generatedUrl = `https://image.pollinations.ai/p/${encodedPrompt}?width=${w}&height=${h}&seed=${seed}&nologo=true`;
      
      const img = new Image();
      img.src = generatedUrl;
      img.onload = () => {
        setImageUrl(generatedUrl);
        setLoading(false);
      };
      img.onerror = () => { throw new Error(); };
    } catch (err) {
      setError('Neural link interrupted. Failed to manifest image.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-between p-4 sm:p-8 font-mono selection:bg-cyan-500 selection:text-black">
      {/* Glow effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="max-w-6xl w-full mx-auto border-b border-gray-800 pb-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 bg-cyan-400 rounded-full animate-ping" />
          <h1 className="text-xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            DESIRE //
          </h1>
        </div>
        <span className="text-xs text-cyan-400 border border-cyan-500/30 px-2 py-1 rounded bg-cyan-950/30">
          SYSTEM_READY
        </span>
      </header>

      {/* Main Grid */}
      <main className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 my-auto py-8 z-10">
        
        {/* Left Input */}
        <div className="border border-gray-800 bg-gray-900/50 p-6 rounded-xl backdrop-blur-md flex flex-col justify-between">
          <form onSubmit={generateImage} className="space-y-6">
            <div className="flex justify-between items-center">
              <label className="text-xs text-gray-400 uppercase tracking-wider">[ 01 / Enter Prompt ]</label>
              <button type="button" onClick={handleSurpriseMe} className="text-xs text-purple-400 hover:underline">
                ⚡ Surprise Me
              </button>
            </div>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="What do you desire to create?"
              rows={4}
              className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 text-sm focus:outline-none focus:border-cyan-500 text-gray-100 resize-none"
            />

            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider block mb-2">[ 02 / Matrix Scale ]</label>
              <div className="grid grid-cols-3 gap-2">
                {['1:1', '16:9', '9:16'].map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    className={`py-2 text-xs border rounded transition-all ${
                      aspectRatio === ratio ? 'border-cyan-500 bg-cyan-950/40 text-cyan-400' : 'border-gray-800 text-gray-400'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 disabled:from-gray-800 disabled:to-gray-900 disabled:text-gray-600 text-white rounded-lg font-bold uppercase tracking-widest text-sm transition-all"
            >
              {loading ? 'Synthesizing...' : 'Materialize'}
            </button>
          </form>

          {error && <p className="text-xs text-red-400 mt-4 border border-red-900/50 p-2 rounded bg-red-950/20">{error}</p>}
        </div>

        {/* Right Output */}
        <div className="border border-gray-800 bg-gray-900/50 p-4 rounded-xl backdrop-blur-md flex items-center justify-center min-h-[350px]">
          {loading ? (
            <div className="text-center space-y-2">
              <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs text-gray-500 uppercase tracking-widest animate-pulse">Rendering Reality...</p>
            </div>
          ) : imageUrl ? (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <img src={imageUrl} alt="AI Core" className="max-w-full max-h-[400px] rounded border border-gray-800 shadow-2xl" />
              <a 
                href={imageUrl} 
                target="_blank" 
                rel="noreferrer"
                className="mt-4 text-xs text-cyan-400 hover:underline border border-cyan-800/40 px-3 py-1.5 rounded bg-gray-950"
              >
                💾 OPEN FULL RES IMAGE
              </a>
            </div>
          ) : (
            <div className="text-center text-gray-600 text-xs uppercase tracking-widest">
              [ Output Matrix Dormant ]
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-[10px] text-gray-600 border-t border-gray-900 pt-4">
        DESIRE FRAMEWORK // TERMINAL ACTIVE
      </footer>
    </div>
  );
}