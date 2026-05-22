import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { userAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import {
  FiZap, FiImage, FiTrendingUp, FiCreditCard,
  FiPlus, FiClock, FiArrowRight
} from 'react-icons/fi';

const StatCard = ({ icon: Icon, label, value, sub, color = 'primary' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass rounded-2xl p-6 card-hover"
  >
    <div className={`w-11 h-11 rounded-xl btn-gradient flex items-center justify-center mb-4`}>
      <Icon className="text-white text-lg" />
    </div>
    <div className="font-display font-700 text-3xl text-white mb-1">{value}</div>
    <div className="text-gray-400 font-body text-sm">{label}</div>
    {sub && <div className="text-primary-400 font-body text-xs mt-1">{sub}</div>}
  </motion.div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userAPI.getStats()
      .then(res => setStats(res.data.stats))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Welcome header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10"
          >
            <div>
              <h1 className="font-display font-700 text-3xl sm:text-4xl text-white mb-1">
                Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0]}</span> 👋
              </h1>
              <p className="text-gray-400 font-body text-sm">
                You're on the <span className="text-primary-400 capitalize font-500">{user?.plan}</span> plan · {user?.credits} credits left
              </p>
            </div>
            <Link to="/generator"
              className="btn-gradient text-white font-body font-500 px-6 py-3 rounded-xl glow-primary flex items-center gap-2 whitespace-nowrap"
            >
              <FiPlus /> New Thumbnail
            </Link>
          </motion.div>

          {/* Stats grid */}
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="glass rounded-2xl p-6 animate-pulse">
                  <div className="w-11 h-11 rounded-xl bg-white/5 mb-4" />
                  <div className="h-8 bg-white/5 rounded-lg w-16 mb-2" />
                  <div className="h-4 bg-white/5 rounded-lg w-24" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              <StatCard icon={FiImage} label="Total Thumbnails" value={stats?.totalThumbnails ?? 0} />
              <StatCard icon={FiTrendingUp} label="This Month" value={stats?.thisMonthCount ?? 0} sub="+12% vs last month" />
              <StatCard icon={FiZap} label="Credits Left" value={user?.credits ?? 0} sub={`${user?.plan} plan`} />
              <StatCard icon={FiCreditCard} label="Plan" value={user?.plan?.toUpperCase() ?? 'FREE'} sub="Upgrade for more" />
            </div>
          )}

          {/* Recent thumbnails */}
          <div className="glass rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-600 text-white text-lg flex items-center gap-2">
                <FiClock className="text-primary-400" /> Recent Thumbnails
              </h2>
              <Link to="/history" className="text-primary-400 hover:text-primary-300 text-sm font-body flex items-center gap-1 transition-colors">
                View all <FiArrowRight className="text-xs" />
              </Link>
            </div>

            {!stats?.recentThumbnails?.length ? (
              <div className="text-center py-12">
                <FiImage className="text-gray-600 text-4xl mx-auto mb-3" />
                <p className="text-gray-400 font-body text-sm mb-4">No thumbnails yet. Create your first one!</p>
                <Link to="/generator"
                  className="btn-gradient text-white font-body font-500 px-6 py-2.5 rounded-xl inline-flex items-center gap-2"
                >
                  <FiZap /> Generate Now
                </Link>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {stats.recentThumbnails.map((t, i) => (
                  <motion.div
                    key={t._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="thumbnail-card"
                  >
                    <img
                      src={t.generatedImage}
                      alt={t.prompt}
                      className="w-full aspect-video object-cover"
                      loading="lazy"
                    />
                    <div className="thumbnail-overlay">
                      <span className="inline-block glass text-xs font-body text-white px-2 py-1 rounded-lg capitalize mb-1">
                        {t.style}
                      </span>
                      <p className="text-white font-body text-xs line-clamp-2">{t.prompt}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Quick actions */}
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { href: '/generator', icon: FiZap, label: 'Generate Thumbnail', desc: 'Create a new AI thumbnail' },
              { href: '/history', icon: FiClock, label: 'View History', desc: 'Browse all your thumbnails' }
            ].map(action => (
              <Link key={action.href} to={action.href}
                className="glass rounded-2xl p-5 card-hover flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl btn-gradient flex items-center justify-center flex-shrink-0">
                  <action.icon className="text-white text-sm" />
                </div>
                <div>
                  <p className="text-white font-body font-500 text-sm group-hover:text-primary-300 transition-colors">{action.label}</p>
                  <p className="text-gray-500 font-body text-xs">{action.desc}</p>
                </div>
                <FiArrowRight className="text-gray-600 ml-auto group-hover:text-primary-400 group-hover:translate-x-1 transition-all text-sm" />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
