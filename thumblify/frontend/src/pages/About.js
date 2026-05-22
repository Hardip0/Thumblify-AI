import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { FiZap, FiArrowRight, FiTarget, FiHeart, FiTrendingUp } from 'react-icons/fi';

const TEAM = [
  { name: 'Alex Johnson', role: 'CEO & Co-Founder', avatar: 'AJ', bio: 'Former YouTube creator with 500K subs. Built Thumblify to solve his own thumbnail problem.' },
  { name: 'Priya Sharma', role: 'CTO & Co-Founder', avatar: 'PS', bio: '10 years of ML engineering. Previously at Google Brain and OpenAI.' },
  { name: 'Marcus Lee', role: 'Head of Design', avatar: 'ML', bio: 'Designed interfaces used by 50M+ people. Obsessed with pixel-perfect UX.' }
];

const VALUES = [
  { icon: FiTarget, title: 'Creator-First', desc: 'Every feature we build starts with a real creator need. We listen, we iterate, we ship.' },
  { icon: FiZap, title: 'Speed Matters', desc: 'Your time is precious. From prompt to download in under 5 seconds — always.' },
  { icon: FiHeart, title: 'Accessible AI', desc: 'Professional-quality tools shouldn\'t require a design degree or a big budget.' },
  { icon: FiTrendingUp, title: 'Growth Focused', desc: 'We measure success by how much your click-through rate improves.' }
];

export default function About() {
  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />

      <div className="pt-28 pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">

          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 glass-light rounded-full px-4 py-2 mb-6">
              <FiHeart className="text-pink-400 text-xs" />
              <span className="text-gray-300 text-xs font-body">Built by creators, for creators</span>
            </div>
            <h1 className="font-display font-800 text-5xl sm:text-6xl text-white mb-6 leading-tight">
              We're on a Mission to Help<br />
              <span className="gradient-text">Every Creator Succeed</span>
            </h1>
            <p className="text-gray-400 font-body text-lg max-w-2xl mx-auto leading-relaxed">
              Thumblify was born from frustration. Hours wasted in Photoshop, expensive designers, declining click-through rates.
              We built the AI solution we always wished existed.
            </p>
          </motion.div>

          {/* Stats band */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-20"
          >
            {[
              { value: '2026', label: 'Founded' },
              { value: '50K+', label: 'Creators' },
              { value: '2M+', label: 'Thumbnails' },
              { value: '8.4%', label: 'Avg CTR Boost' }
            ].map(s => (
              <div key={s.label}>
                <div className="font-display font-800 text-3xl gradient-text mb-1">{s.value}</div>
                <div className="text-gray-400 font-body text-sm">{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display font-700 text-3xl text-white mb-5">The Story Behind Thumblify</h2>
                <div className="space-y-4 text-gray-400 font-body text-sm leading-relaxed">
                  <p>
                    In 2025, our founder Alex was running a growing tech YouTube channel. Despite great content, his videos weren't getting the clicks they deserved. The problem? Thumbnails. Creating them took hours and the results were mediocre.
                  </p>
                  <p>
                    He tried every tool — Canva, Photoshop, even freelance designers. Nothing was fast enough, affordable enough, or good enough. So he called Priya, and together they started building.
                  </p>
                  <p>
                    Six months later, Thumblify launched. Within a week, 10,000 creators had signed up. Within a month, over 500,000 thumbnails had been generated. Today, creators using Thumblify see an average 8.4% increase in click-through rate.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="glass rounded-3xl p-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-600/10" />
                  <div className="relative z-10 text-center">
                    <div className="font-display font-800 text-7xl gradient-text mb-2">8.4%</div>
                    <div className="text-white font-body font-500 text-lg mb-1">Average CTR increase</div>
                    <div className="text-gray-400 font-body text-sm">reported by Thumblify users in their first month</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="font-display font-700 text-3xl text-white mb-8 text-center">Our Values</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {VALUES.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-6 card-hover"
                >
                  <div className="w-10 h-10 rounded-xl btn-gradient flex items-center justify-center mb-4">
                    <v.icon className="text-white text-sm" />
                  </div>
                  <h3 className="font-display font-600 text-white mb-2">{v.title}</h3>
                  <p className="text-gray-400 font-body text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Team */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-display font-700 text-3xl text-white mb-8 text-center">The Team</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {TEAM.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-6 text-center card-hover"
                >
                  <div className="w-16 h-16 rounded-2xl btn-gradient flex items-center justify-center text-white text-xl font-display font-700 mx-auto mb-4">
                    {member.avatar}
                  </div>
                  <h3 className="font-display font-600 text-white mb-1">{member.name}</h3>
                  <p className="text-primary-400 font-body text-xs mb-3">{member.role}</p>
                  <p className="text-gray-400 font-body text-sm leading-relaxed">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-600/10 pointer-events-none" />
            <h2 className="font-display font-700 text-3xl text-white mb-3 relative z-10">
              Ready to Join the <span className="gradient-text">Creator Revolution?</span>
            </h2>
            <p className="text-gray-400 font-body text-base mb-8 relative z-10">Start with 10 free thumbnails. No credit card needed.</p>
            <Link to="/register"
              className="btn-gradient text-white font-body font-600 px-8 py-4 rounded-2xl glow-primary inline-flex items-center gap-2 group relative z-10"
            >
              Start for Free <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
