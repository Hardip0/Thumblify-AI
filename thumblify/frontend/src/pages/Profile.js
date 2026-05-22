import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { userAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import {
  FiUser, FiMail, FiEdit3, FiSave, FiCamera,
  FiZap, FiImage, FiCalendar, FiShield
} from 'react-icons/fi';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [loading, setLoading] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const fileRef = useRef();

  const handleSave = async () => {
    if (!name.trim()) return toast.error('Name cannot be empty');
    setLoading(true);
    try {
      const { data } = await userAPI.updateProfile({ name });
      updateUser(data.user);
      toast.success('Profile updated!');
      setEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('avatar', file);
    setAvatarLoading(true);
    try {
      const { data } = await userAPI.uploadAvatar(formData);
      updateUser({ avatar: data.avatar });
      toast.success('Avatar updated!');
    } catch {
      toast.error('Failed to upload avatar');
    } finally {
      setAvatarLoading(false);
    }
  };

  const stats = [
    { icon: FiImage, label: 'Total Generated', value: user?.totalGenerated ?? 0 },
    { icon: FiZap, label: 'Credits Left', value: user?.credits ?? 0 },
    { icon: FiShield, label: 'Current Plan', value: user?.plan?.toUpperCase() ?? 'FREE' },
    { icon: FiCalendar, label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '—' }
  ];

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-700 text-3xl text-white mb-8 flex items-center gap-2"
          >
            <FiUser className="text-primary-400" /> My Profile
          </motion.h1>

          {/* Avatar + Name card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-3xl p-8 mb-6"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-24 h-24 rounded-2xl overflow-hidden btn-gradient flex items-center justify-center text-white font-display font-700 text-3xl">
                  {user?.avatar
                    ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    : user?.name?.[0]?.toUpperCase()
                  }
                </div>
                <button
                  onClick={() => fileRef.current?.click()}
                  disabled={avatarLoading}
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-xl btn-gradient flex items-center justify-center text-white hover:scale-110 transition-transform disabled:opacity-60"
                >
                  {avatarLoading
                    ? <div className="w-3.5 h-3.5 border border-white/40 border-t-white rounded-full animate-spin" />
                    : <FiCamera className="text-xs" />
                  }
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
              </div>

              {/* Info */}
              <div className="flex-1 w-full">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="font-display font-700 text-2xl text-white">{user?.name}</h2>
                    <p className="text-gray-400 font-body text-sm">{user?.email}</p>
                  </div>
                  <button
                    onClick={() => editing ? handleSave() : setEditing(true)}
                    disabled={loading}
                    className="btn-gradient text-white font-body font-500 px-4 py-2 rounded-xl flex items-center gap-2 text-sm glow-primary disabled:opacity-60"
                  >
                    {loading
                      ? <div className="w-4 h-4 border border-white/40 border-t-white rounded-full animate-spin" />
                      : editing ? <><FiSave className="text-xs" /> Save</> : <><FiEdit3 className="text-xs" /> Edit</>
                    }
                  </button>
                </div>

                {editing ? (
                  <div className="space-y-3">
                    <div>
                      <label className="text-gray-400 font-body text-xs mb-1 block">Full Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="input-dark w-full rounded-xl py-2.5 px-4 text-sm font-body"
                        autoFocus
                      />
                    </div>
                    <button onClick={() => setEditing(false)} className="text-gray-500 text-xs font-body hover:text-gray-300 transition-colors">
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    <span className="glass-light text-primary-400 text-xs font-body px-3 py-1.5 rounded-lg capitalize">
                      {user?.plan} plan
                    </span>
                    <span className="glass-light text-gray-400 text-xs font-body px-3 py-1.5 rounded-lg">
                      {user?.role}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="glass rounded-2xl p-4 text-center"
              >
                <s.icon className="text-primary-400 mx-auto mb-2 text-lg" />
                <div className="font-display font-700 text-xl text-white">{s.value}</div>
                <div className="text-gray-500 font-body text-xs mt-0.5">{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Account info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-3xl p-6"
          >
            <h3 className="font-display font-600 text-white mb-4 flex items-center gap-2">
              <FiShield className="text-primary-400" /> Account Details
            </h3>
            <div className="space-y-4">
              {[
                { icon: FiUser, label: 'Full Name', value: user?.name },
                { icon: FiMail, label: 'Email Address', value: user?.email },
                { icon: FiShield, label: 'Account Type', value: user?.role === 'admin' ? 'Administrator' : 'Standard User' }
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0">
                  <div className="w-8 h-8 rounded-lg glass-light flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-gray-400 text-sm" />
                  </div>
                  <div>
                    <p className="text-gray-500 font-body text-xs">{item.label}</p>
                    <p className="text-white font-body text-sm font-500">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
