import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { thumbnailAPI } from '../utils/api';
import {
  FiClock, FiDownload, FiTrash2, FiZap, FiImage,
  FiChevronLeft, FiChevronRight
} from 'react-icons/fi';

export default function History() {
  const [thumbnails, setThumbnails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ pages: 1, total: 0 });
  const [deleting, setDeleting] = useState(null);

  const fetchHistory = async (p = 1) => {
    setLoading(true);
    try {
      const { data } = await thumbnailAPI.getHistory(p, 12);
      setThumbnails(data.thumbnails);
      setPagination(data.pagination);
    } catch {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchHistory(page); }, [page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this thumbnail? This cannot be undone.')) return;
    setDeleting(id);
    try {
      await thumbnailAPI.delete(id);
      setThumbnails(prev => prev.filter(t => t._id !== id));
      setPagination(prev => ({ ...prev, total: prev.total - 1 }));
      toast.success('Thumbnail deleted');
    } catch {
      toast.error('Failed to delete');
    } finally {
      setDeleting(null);
    }
  };

  const handleDownload = async (thumbnail) => {
    try {
      const response = await fetch(thumbnail.generatedImage);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `thumblify-${thumbnail._id}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      await thumbnailAPI.incrementDownload(thumbnail._id);
      toast.success('Downloaded!');
    } catch {
      window.open(thumbnail.generatedImage, '_blank');
    }
  };

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />

      <div className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
          >
            <div>
              <h1 className="font-display font-700 text-3xl text-white mb-1 flex items-center gap-2">
                <FiClock className="text-primary-400" /> Thumbnail History
              </h1>
              <p className="text-gray-400 font-body text-sm">
                {pagination.total} thumbnail{pagination.total !== 1 ? 's' : ''} generated
              </p>
            </div>
            <Link to="/generator"
              className="btn-gradient text-white font-body font-500 px-5 py-2.5 rounded-xl flex items-center gap-2"
            >
              <FiZap className="text-sm" /> New Thumbnail
            </Link>
          </motion.div>

          {/* Grid */}
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="glass rounded-2xl overflow-hidden animate-pulse">
                  <div className="aspect-video bg-white/5" />
                  <div className="p-4 space-y-2">
                    <div className="h-3 bg-white/5 rounded w-3/4" />
                    <div className="h-3 bg-white/5 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : thumbnails.length === 0 ? (
            <div className="glass rounded-2xl p-16 text-center">
              <FiImage className="text-gray-600 text-5xl mx-auto mb-4" />
              <p className="text-white font-body font-500 text-lg mb-2">No thumbnails yet</p>
              <p className="text-gray-400 font-body text-sm mb-6">Start generating to see your history here</p>
              <Link to="/generator"
                className="btn-gradient text-white font-body font-500 px-6 py-3 rounded-xl inline-flex items-center gap-2"
              >
                <FiZap /> Generate Your First Thumbnail
              </Link>
            </div>
          ) : (
            <AnimatePresence>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {thumbnails.map((t, i) => (
                  <motion.div
                    key={t._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.04 }}
                    className="glass rounded-2xl overflow-hidden group card-hover"
                  >
                    {/* Image */}
                    <div className="relative aspect-video bg-dark-900 overflow-hidden">
                      <img
                        src={t.generatedImage}
                        alt={t.prompt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      {/* Hover actions */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleDownload(t)}
                          className="w-9 h-9 rounded-xl btn-gradient flex items-center justify-center text-white hover:scale-110 transition-transform"
                        >
                          <FiDownload className="text-sm" />
                        </button>
                        <button
                          onClick={() => handleDelete(t._id)}
                          disabled={deleting === t._id}
                          className="w-9 h-9 rounded-xl bg-red-500/80 flex items-center justify-center text-white hover:bg-red-500 hover:scale-110 transition-all disabled:opacity-50"
                        >
                          {deleting === t._id
                            ? <div className="w-4 h-4 border border-white/50 border-t-white rounded-full animate-spin" />
                            : <FiTrash2 className="text-sm" />
                          }
                        </button>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="inline-block text-xs font-body text-primary-400 glass-light px-2 py-0.5 rounded-lg capitalize">
                          {t.style}
                        </span>
                        <span className="text-gray-600 text-xs font-body">
                          {new Date(t.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-300 font-body text-xs line-clamp-2 leading-relaxed">
                        {t.prompt}
                      </p>
                      {t.suggestedTitle && (
                        <p className="text-gray-500 font-body text-xs mt-1.5 italic line-clamp-1">
                          💡 {t.suggestedTitle}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-3 mt-10">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-10 h-10 rounded-xl glass-light flex items-center justify-center text-gray-400 hover:text-white disabled:opacity-40 transition-all"
              >
                <FiChevronLeft />
              </button>

              <span className="text-gray-400 font-body text-sm">
                Page {page} of {pagination.pages}
              </span>

              <button
                onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
                disabled={page === pagination.pages}
                className="w-10 h-10 rounded-xl glass-light flex items-center justify-center text-gray-400 hover:text-white disabled:opacity-40 transition-all"
              >
                <FiChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
