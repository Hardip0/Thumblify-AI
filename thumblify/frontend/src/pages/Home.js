import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import {
  FiZap, FiArrowRight, FiStar, FiCheck,
  FiImage, FiDownload, FiClock, FiShield
} from 'react-icons/fi';

const STYLES = ['gaming', 'tech', 'education', 'vlog', 'podcast', 'finance'];

const STATS = [
  { value: '2M+', label: 'Thumbnails Generated' },
  { value: '50K+', label: 'Happy Creators' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '< 5s', label: 'Generation Time' }
];

const FEATURES = [
  { icon: FiZap, title: 'AI-Powered Generation', desc: 'Stable Diffusion XL generates stunning thumbnails from your text prompts in seconds.' },
  { icon: FiImage, title: '6 Thumbnail Styles', desc: 'Gaming, Tech, Education, Vlog, Podcast, and Finance — tailored prompts for every niche.' },
  { icon: FiStar, title: 'AI Title Suggestions', desc: 'Get catchy, algorithm-friendly title ideas generated alongside each thumbnail.' },
  { icon: FiDownload, title: 'HD Download', desc: 'Download your thumbnails at 1280×720 in full HD, ready to upload to YouTube.' },
  { icon: FiClock, title: 'Generation History', desc: 'Every thumbnail you create is saved to your personal library for easy access.' },
  { icon: FiShield, title: 'Credit System', desc: 'Flexible credit-based system. Start free, scale as your channel grows.' }
];

const TESTIMONIALS = [
  { name: 'Alex Rivera', channel: 'TechWithAlex · 280K subs', text: 'My CTR jumped from 3% to 8% after switching to Thumblify. The AI just gets YouTube aesthetics.', avatar: 'AR', stars: 5 },
  { name: 'Sarah Kim', channel: 'FinanceFlow · 120K subs', text: 'I used to spend hours designing thumbnails. Now it takes 30 seconds. Absolutely game-changing.', avatar: 'SK', stars: 5 },
  { name: 'Marcus Chen', channel: 'CodeMarcus · 90K subs', text: 'The Tech style thumbnails are insane. Looks like I hired a professional designer.', avatar: 'MC', stars: 5 }
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Home() {
  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />

      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 overflow-hidden">
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

        {/* Glow orbs */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-primary-600/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-accent-600/10 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 glass-light rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gray-300 text-sm font-body">AI-Powered · 2M+ Thumbnails Generated</span>
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-800 text-5xl sm:text-7xl lg:text-8xl leading-tight mb-6 text-white"
          >
            Create Stunning<br />
            <span className="gradient-text">YouTube Thumbnails</span><br />
            with AI
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-400 text-lg sm:text-xl font-body max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Generate professional thumbnails that drive clicks using the power of AI.
            Just describe your thumbnail and watch the magic happen in seconds.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/register"
              className="btn-gradient text-white font-body font-600 px-8 py-4 rounded-2xl text-base glow-primary flex items-center gap-2 group"
            >
              Start Creating Free
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/generator"
              className="glass-light text-gray-300 hover:text-white font-body font-500 px-8 py-4 rounded-2xl text-base border border-white/10 hover:border-primary-500/30 transition-all flex items-center gap-2"
            >
              <FiZap className="text-primary-400" />
              Try Generator
            </Link>
          </motion.div>

          {/* Style pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-2 mt-10"
          >
            {STYLES.map((style, i) => (
              <motion.span
                key={style}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                className="glass-light text-gray-400 text-xs font-body font-500 px-3 py-1.5 rounded-full capitalize border border-white/5"
              >
                {style}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Stats ────────────────────────────────────────────────────────── */}
      <section className="py-16 px-4 sm:px-6 border-y border-white/5">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-display font-800 text-3xl sm:text-4xl gradient-text mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm font-body">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Features ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-700 text-4xl sm:text-5xl text-white mb-4">
              Everything You Need to <span className="gradient-text">Go Viral</span>
            </h2>
            <p className="text-gray-400 font-body text-lg max-w-xl mx-auto">
              Professional-grade AI tools that would normally cost thousands per month.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 card-hover"
              >
                <div className="w-12 h-12 rounded-xl btn-gradient flex items-center justify-center mb-4 glow-primary">
                  <f.icon className="text-white text-lg" />
                </div>
                <h3 className="font-display font-600 text-white text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 font-body text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-700 text-4xl sm:text-5xl text-white mb-4">
              Loved by <span className="gradient-text">Creators</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex mb-4 gap-0.5">
                  {[...Array(t.stars)].map((_, i) => (
                    <FiStar key={i} className="text-yellow-400 fill-yellow-400 text-sm" />
                  ))}
                </div>
                <p className="text-gray-300 font-body text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl btn-gradient flex items-center justify-center text-white text-sm font-display font-700">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-body font-500 text-sm">{t.name}</p>
                    <p className="text-gray-500 font-body text-xs">{t.channel}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-600/10 pointer-events-none" />
            <FiZap className="text-5xl gradient-text mx-auto mb-6" />
            <h2 className="font-display font-700 text-3xl sm:text-4xl text-white mb-4">
              Start Creating <span className="gradient-text">Today</span>
            </h2>
            <p className="text-gray-400 font-body text-lg mb-8 max-w-md mx-auto">
              Join 50,000+ creators using Thumblify AI. 10 free thumbnails every month. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register"
                className="btn-gradient text-white font-body font-600 px-8 py-4 rounded-2xl glow-primary flex items-center justify-center gap-2 group"
              >
                Get Started Free
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="flex items-center justify-center gap-6 mt-6">
              {['10 free thumbnails', 'No credit card', 'Cancel anytime'].map(item => (
                <div key={item} className="flex items-center gap-1.5 text-gray-400 text-xs font-body">
                  <FiCheck className="text-green-400 text-xs" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
