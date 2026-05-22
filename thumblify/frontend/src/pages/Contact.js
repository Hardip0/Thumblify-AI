import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { FiMail, FiMessageSquare, FiUser, FiSend, FiTwitter, FiGithub, FiZap } from 'react-icons/fi';

const TOPICS = ['General Question', 'Bug Report', 'Feature Request', 'Billing', 'Partnership', 'Other'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return toast.error('Please fill in all required fields');
    setLoading(true);
    // Simulate sending (replace with real API call)
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
    toast.success('Message sent! We\'ll get back to you soon 🎉');
  };

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />

      <div className="pt-28 pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-14"
          >
            <h1 className="font-display font-700 text-5xl sm:text-6xl text-white mb-4">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-gray-400 font-body text-lg max-w-xl mx-auto">
              Have a question or feedback? We typically respond within 24 hours.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-8">
            {/* Left: contact info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="md:col-span-2 space-y-5"
            >
              {[
                { icon: FiMail, label: 'Email Us', value: 'hello@thumblify.ai', href: 'mailto:hello@thumblify.ai' },
                { icon: FiTwitter, label: 'Twitter / X', value: '@thumblifyai', href: 'https://twitter.com/thumblifyai' },
                { icon: FiGithub, label: 'GitHub', value: 'github.com/thumblify', href: 'https://github.com/thumblify' }
              ].map(c => (
                <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
                  className="glass rounded-2xl p-5 flex items-center gap-4 card-hover group block"
                >
                  <div className="w-10 h-10 rounded-xl btn-gradient flex items-center justify-center flex-shrink-0">
                    <c.icon className="text-white text-sm" />
                  </div>
                  <div>
                    <p className="text-gray-500 font-body text-xs">{c.label}</p>
                    <p className="text-white font-body font-500 text-sm group-hover:text-primary-300 transition-colors">{c.value}</p>
                  </div>
                </a>
              ))}

              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white font-body font-500 text-sm">Response Time</span>
                </div>
                <p className="text-gray-400 font-body text-sm leading-relaxed">
                  We usually respond within <span className="text-primary-400 font-500">2–4 hours</span> during business days (9AM–6PM IST).
                </p>
              </div>

              <div className="glass rounded-2xl p-6">
                <FiZap className="text-primary-400 text-xl mb-3" />
                <h3 className="text-white font-body font-500 text-sm mb-2">Need instant help?</h3>
                <p className="text-gray-400 font-body text-xs leading-relaxed">
                  Check our documentation or browse community answers — most questions are answered there.
                </p>
              </div>
            </motion.div>

            {/* Right: form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="md:col-span-3"
            >
              <div className="glass rounded-2xl p-8">
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 rounded-2xl btn-gradient flex items-center justify-center mx-auto mb-5 glow-primary">
                      <FiSend className="text-white text-2xl" />
                    </div>
                    <h3 className="font-display font-700 text-2xl text-white mb-2">Message Sent!</h3>
                    <p className="text-gray-400 font-body text-sm mb-6">
                      Thanks for reaching out. We'll get back to you at <span className="text-primary-400">{form.email}</span> within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSent(false); setForm({ name: '', email: '', topic: '', message: '' }); }}
                      className="glass-light text-gray-300 hover:text-white font-body font-500 px-5 py-2.5 rounded-xl text-sm border border-white/10 transition-all"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-gray-400 font-body text-sm mb-2 flex items-center gap-2">
                          <FiUser className="text-xs" /> Your Name *
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                          placeholder="John Doe"
                          className="input-dark w-full rounded-xl py-3 px-4 text-sm font-body"
                        />
                      </div>
                      <div>
                        <label className="text-gray-400 font-body text-sm mb-2 flex items-center gap-2">
                          <FiMail className="text-xs" /> Email *
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={e => setForm({ ...form, email: e.target.value })}
                          placeholder="you@email.com"
                          className="input-dark w-full rounded-xl py-3 px-4 text-sm font-body"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-gray-400 font-body text-sm mb-2 block">Topic</label>
                      <select
                        value={form.topic}
                        onChange={e => setForm({ ...form, topic: e.target.value })}
                        className="input-dark w-full rounded-xl py-3 px-4 text-sm font-body"
                      >
                        <option value="">Select a topic</option>
                        {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="text-gray-400 font-body text-sm mb-2 flex items-center gap-2">
                        <FiMessageSquare className="text-xs" /> Message *
                      </label>
                      <textarea
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us how we can help you..."
                        rows={5}
                        className="input-dark w-full rounded-xl py-3 px-4 text-sm font-body resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-gradient text-white font-body font-600 py-3.5 rounded-xl flex items-center justify-center gap-2 glow-primary disabled:opacity-60 text-sm"
                    >
                      {loading ? (
                        <><div className="w-4 h-4 border border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                      ) : (
                        <><FiSend className="text-xs" /> Send Message</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
