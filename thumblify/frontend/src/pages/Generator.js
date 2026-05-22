import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { thumbnailAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import {
  FiZap, FiUpload, FiX, FiDownload, FiRefreshCw,
  FiImage, FiStar, FiChevronDown
} from 'react-icons/fi';

const STYLES = [
  { id: 'gaming', label: '🎮 Gaming', desc: 'Epic, vibrant, action-packed' },
  { id: 'tech', label: '💻 Tech', desc: 'Clean, modern, minimal' },
  { id: 'education', label: '📚 Education', desc: 'Bright, friendly, clear' },
  { id: 'vlog', label: '📸 Vlog', desc: 'Lifestyle, warm, authentic' },
  { id: 'podcast', label: '🎙️ Podcast', desc: 'Professional, studio look' },
  { id: 'finance', label: '💰 Finance', desc: 'Trustworthy, data-driven' }
];

const PROMPT_SUGGESTIONS = [
  'Epic gamer reaction to impossible challenge',
  'Python tutorial for absolute beginners 2024',
  'I tested 10 AI tools so you don\'t have to',
  'From $0 to $10k/month - my exact strategy',
  'Morning routine that changed my life',
  'Building a SaaS in 24 hours'
];

export default function Generator() {
  const { user, updateUser } = useAuth();
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('general');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setUploadedImage({ file, preview: reader.result });
    reader.readAsDataURL(file);
    toast.success('Image uploaded! It will guide the generation.');
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const handleGenerate = async () => {
    if (!prompt.trim()) return toast.error('Please enter a prompt to generate a thumbnail');
    if (user?.credits <= 0) return toast.error('No credits remaining. Please upgrade your plan.');

    setLoading(true);
    setResult(null);

    try {
      const { data } = await thumbnailAPI.generate({ prompt: prompt.trim(), style });
      setResult(data.thumbnail);
      updateUser({ credits: user.credits - 1 });
      toast.success('Thumbnail generated! ✨');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!result) return;
    try {
      const response = await fetch(result.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `thumblify-${result.id}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      await thumbnailAPI.incrementDownload(result.id);
      toast.success('Downloaded! 🎉');
    } catch {
      // fallback: open in new tab
      window.open(result.imageUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />

      <div className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 glass-light rounded-full px-4 py-2 mb-4">
              <FiZap className="text-primary-400 text-xs" />
              <span className="text-gray-300 text-xs font-body">
                {user?.credits ?? 0} credits remaining
              </span>
            </div>
            <h1 className="font-display font-700 text-4xl sm:text-5xl text-white mb-3">
              AI Thumbnail <span className="gradient-text">Generator</span>
            </h1>
            <p className="text-gray-400 font-body text-lg">
              Describe your thumbnail and let AI do the rest
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* ─── Left panel: inputs ────────────────────────────────── */}
            <div className="lg:col-span-2 space-y-5">
              {/* Prompt */}
              <div className="glass rounded-2xl p-5">
                <label className="text-white font-body font-500 text-sm mb-3 block">
                  Describe your thumbnail
                </label>
                <div className="relative">
                  <textarea
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    placeholder="e.g. Epic gamer reaction to impossible challenge with explosion background..."
                    className="input-dark w-full rounded-xl p-4 text-sm font-body resize-none h-28"
                    maxLength={500}
                  />
                  <span className="absolute bottom-3 right-3 text-xs text-gray-500 font-body">
                    {prompt.length}/500
                  </span>
                </div>

                {/* Suggestions */}
                <button
                  onClick={() => setShowSuggestions(!showSuggestions)}
                  className="flex items-center gap-1.5 text-primary-400 hover:text-primary-300 text-xs font-body mt-2 transition-colors"
                >
                  <FiStar className="text-xs" />
                  Prompt suggestions
                  <FiChevronDown className={`text-xs transition-transform ${showSuggestions ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {showSuggestions && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 space-y-1.5 overflow-hidden"
                    >
                      {PROMPT_SUGGESTIONS.map(s => (
                        <button
                          key={s}
                          onClick={() => { setPrompt(s); setShowSuggestions(false); }}
                          className="w-full text-left text-xs font-body text-gray-400 hover:text-white py-1.5 px-3 rounded-lg hover:bg-white/5 transition-all"
                        >
                          {s}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Style picker */}
              <div className="glass rounded-2xl p-5">
                <label className="text-white font-body font-500 text-sm mb-3 block">Thumbnail Style</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setStyle('general')}
                    className={`py-2 px-3 rounded-xl text-xs font-body text-left transition-all ${
                      style === 'general'
                        ? 'btn-gradient text-white'
                        : 'glass-light text-gray-400 hover:text-white'
                    }`}
                  >
                    ✨ General
                  </button>
                  {STYLES.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setStyle(s.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-body text-left transition-all ${
                        style === s.id
                          ? 'btn-gradient text-white'
                          : 'glass-light text-gray-400 hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Image upload */}
              <div className="glass rounded-2xl p-5">
                <label className="text-white font-body font-500 text-sm mb-3 block">
                  Reference Image <span className="text-gray-500 font-400">(optional)</span>
                </label>

                {uploadedImage ? (
                  <div className="relative rounded-xl overflow-hidden">
                    <img src={uploadedImage.preview} alt="Reference" className="w-full h-28 object-cover" />
                    <button
                      onClick={() => setUploadedImage(null)}
                      className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 flex items-center justify-center text-white hover:bg-red-500/80 transition-colors"
                    >
                      <FiX className="text-xs" />
                    </button>
                  </div>
                ) : (
                  <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                      isDragActive
                        ? 'border-primary-500 bg-primary-500/10'
                        : 'border-white/10 hover:border-primary-500/40 hover:bg-white/2'
                    }`}
                  >
                    <input {...getInputProps()} />
                    <FiUpload className="text-gray-500 text-xl mx-auto mb-2" />
                    <p className="text-gray-400 text-xs font-body">
                      {isDragActive ? 'Drop here!' : 'Drag & drop or click to upload'}
                    </p>
                    <p className="text-gray-600 text-xs font-body mt-1">PNG, JPG, WebP · max 10MB</p>
                  </div>
                )}
              </div>

              {/* Generate button */}
              <button
                onClick={handleGenerate}
                disabled={loading || !prompt.trim()}
                className="w-full btn-gradient text-white font-body font-600 py-4 rounded-2xl flex items-center justify-center gap-2 glow-primary disabled:opacity-50 disabled:cursor-not-allowed group text-base"
              >
                {loading ? (
                  <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating...</>
                ) : (
                  <><FiZap className="group-hover:scale-110 transition-transform" /> Generate Thumbnail</>
                )}
              </button>
            </div>

            {/* ─── Right panel: result ───────────────────────────────── */}
            <div className="lg:col-span-3">
              <div className="glass rounded-2xl overflow-hidden h-full min-h-80">
                {loading && (
                  <div className="h-full flex flex-col items-center justify-center gap-6 p-12">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-2xl btn-gradient flex items-center justify-center glow-primary animate-pulse">
                        <FiZap className="text-white text-3xl" />
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-white font-display font-600 text-lg mb-1">Creating your thumbnail...</p>
                      <p className="text-gray-400 font-body text-sm">AI is working its magic ✨</p>
                    </div>
                    <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="progress-bar h-full rounded-full" />
                    </div>
                  </div>
                )}

                {!loading && !result && (
                  <div className="h-full flex flex-col items-center justify-center gap-4 p-12">
                    <div className="w-20 h-20 rounded-2xl glass-light flex items-center justify-center">
                      <FiImage className="text-gray-500 text-3xl" />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-body font-500 text-base mb-1">Your thumbnail will appear here</p>
                      <p className="text-gray-500 font-body text-sm">Enter a prompt and click Generate</p>
                    </div>
                  </div>
                )}

                {!loading && result && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col"
                  >
                    {/* Image */}
                    <div className="relative flex-1 min-h-60 bg-black">
                      <img
                        src={result.imageUrl}
                        alt={result.prompt}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Result details */}
                    <div className="p-5 border-t border-white/5">
                      {result.suggestedTitle && (
                        <div className="mb-4">
                          <p className="text-gray-500 font-body text-xs mb-1.5">💡 Suggested Title</p>
                          <p className="text-white font-body font-500 text-sm glass-light rounded-xl px-3 py-2">
                            {result.suggestedTitle}
                          </p>
                        </div>
                      )}

                      <div className="flex gap-3">
                        <button
                          onClick={handleDownload}
                          className="flex-1 btn-gradient text-white font-body font-500 py-3 rounded-xl flex items-center justify-center gap-2 glow-primary text-sm"
                        >
                          <FiDownload className="text-sm" />
                          Download HD
                        </button>
                        <button
                          onClick={handleGenerate}
                          className="glass-light text-gray-300 hover:text-white font-body font-500 py-3 px-4 rounded-xl flex items-center gap-2 transition-all text-sm border border-white/10 hover:border-primary-500/30"
                        >
                          <FiRefreshCw className="text-sm" />
                          Regenerate
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
