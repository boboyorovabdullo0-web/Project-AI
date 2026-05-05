import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, MapPin, Briefcase, Info, Loader2 } from 'lucide-react';
import { useApp } from '../AppContext';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: any;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({ isOpen, onClose, currentUser }) => {
  const { t, updateUser, updateProfile, fetchProfile, uploadPhoto } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    fullName: currentUser?.fullName || '',
    headline: '',
    bio: '',
    location: '',
    avatarUrl: currentUser?.avatar || '',
    website: '',
    phone: '',
  });

  useEffect(() => {
    if (isOpen && currentUser?.id) {
      const loadProfileData = async () => {
        try {
          const profileData = await fetchProfile(currentUser.id);
          if (profileData) {
            setProfile(profileData);
            setFormData(prev => ({
              ...prev,
              headline: profileData.headline || '',
              bio: profileData.bio || '',
              location: profileData.location || '',
              avatarUrl: profileData.avatarUrl || currentUser?.avatar || '',
              website: profileData.website || '',
              phone: profileData.phone || '',
            }));
          }
        } catch (error) {
          console.warn("Profile not found or fetch failed, using default data", error);
          // Don't set profile, so we know to call createProfile later
        }
      };
      loadProfileData();
    }
  }, [isOpen, currentUser, fetchProfile]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    try {
      const result = await uploadPhoto(file);
      const url = result?.url || result;
      setFormData(prev => ({ ...prev, avatarUrl: url }));
    } catch (error) {
      console.error("Photo upload failed", error);
      alert("Failed to upload photo");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // 1. Update User (Name)
      if (formData.fullName !== currentUser.fullName) {
        await updateUser(currentUser.id, { fullName: formData.fullName });
      }

      // 2. Update Profile
      const profilePayload = {
        userId: currentUser.id,
        headline: formData.headline,
        bio: formData.bio,
        location: formData.location,
        avatarUrl: formData.avatarUrl,
        website: formData.website,
        phone: formData.phone,
        openToWork: profile?.openToWork || false
      };

      if (profile?.id) {
        await updateProfile(profile.id, profilePayload);
      } else {
        await createProfile(profilePayload);
      }

      alert("Profile updated successfully!");
      onClose();
      window.location.reload(); // Simple way to refresh data
    } catch (error) {
      console.error("Update failed", error);
      alert("Failed to update profile. Please check console for details.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-white dark:bg-[#0f172a] rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Modal Header */}
            <div className="p-6 md:p-8 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">{t.profile.editProfile}</h2>
                <p className="text-sm font-medium text-slate-500 mt-1">{t.profile.updateIdentity}</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full text-slate-400 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
              {/* Avatar Section */}
              <div className="flex flex-col items-center gap-4">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-white dark:border-white/10 shadow-xl">
                    <img 
                      src={formData.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.fullName)}&background=0057b7&color=fff`} 
                      alt="Avatar" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-3xl">
                    <Camera className="text-white w-8 h-8" />
                    <input type="file" className="hidden" onChange={handlePhotoUpload} accept="image/*" />
                  </label>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.profile.photoChange}</p>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    {t.profile.fullName}
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={e => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white transition-all"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    {t.profile.headline}
                  </label>
                  <input
                    type="text"
                    value={formData.headline}
                    onChange={e => setFormData(prev => ({ ...prev, headline: e.target.value }))}
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white transition-all"
                    placeholder="e.g. Senior Software Engineer"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    {t.profile.location}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={formData.location}
                      onChange={e => setFormData(prev => ({ ...prev, location: e.target.value }))}
                      className="w-full pl-12 pr-5 py-4 bg-slate-50 dark:bg-white/5 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white transition-all"
                      placeholder="e.g. Dushanbe, Tajikistan"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    {t.profile.website}
                  </label>
                  <input
                    type="text"
                    value={formData.website}
                    onChange={e => setFormData(prev => ({ ...prev, website: e.target.value }))}
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white transition-all"
                    placeholder="https://example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  {t.profile.bioLabel}
                </label>
                <textarea
                  rows={4}
                  value={formData.bio}
                  onChange={e => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                  className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white transition-all resize-none"
                  placeholder="Tell the world about yourself..."
                />
              </div>
            </form>

            {/* Modal Footer */}
            <div className="p-6 md:p-8 border-t border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/5 flex gap-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-slate-50 transition-all dark:text-white"
              >
                {t.profile.cancel}
              </button>
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="flex-[2] py-4 bg-[#0057b7] text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t.profile.saving}
                  </>
                ) : (
                  t.profile.saveChanges
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EditProfileModal;
