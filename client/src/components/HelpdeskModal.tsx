import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react';
import { ApiService } from '../services/api';

interface HelpdeskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpdeskModal: React.FC<HelpdeskModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    university: 'MANUU',
    type: 'CUET Coaching / Entrance Support',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await ApiService.submitContact(formData);
      if (res.success) {
        setSubmitted(true);
      } else {
        setError(res.message || 'Submission failed. Please try again.');
      }
    } catch {
      setError('An error occurred. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 bg-white border border-[#C5CED8] rounded-[3px] text-[14px] text-[#121820] placeholder:text-[#84909E] focus:border-[#0050A0] outline-none transition-colors';

  const labelClass =
    'block text-[11px] font-bold uppercase tracking-[0.08em] text-[#3B4654] mb-1.5';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#121820]/60 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="helpdesk-modal-title"
    >
      <div
        className="bg-white rounded-[6px] border border-[#D6DCE3] border-t-[3px] border-t-[#0050A0] shadow-[0_18px_48px_rgba(18,24,32,0.22)] max-w-[540px] w-full overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Light Header */}
        <div className="px-6 sm:px-7 pt-6 pb-5 border-b border-[#E8ECF0] flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#008830]">
              <span>100% Free Student Service</span>
            </div>
            <h2
              id="helpdesk-modal-title"
              className="font-display text-2xl sm:text-[1.7rem] leading-tight text-[#121820]"
            >
              Admission &amp; Coaching Helpdesk
            </h2>
            <p className="font-reading text-[14px] text-[#4E5A68] leading-snug">
              Connect with university mentors for CUET preparation, forms, hostels, and scholarships.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close helpdesk dialog"
            className="p-1.5 text-[#4E5A68] hover:text-[#121820] hover:bg-[#F4F6F9] rounded-[3px] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="px-6 sm:px-7 py-6 overflow-y-auto flex-1">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#008830] mx-auto" />
              <div className="space-y-2">
                <h3 className="font-display text-2xl text-[#121820]">
                  Request Received
                </h3>
                <p className="font-reading text-[15px] text-[#4E5A68] max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#121820]">{formData.name}</strong>. A mentor from the{' '}
                  <strong className="text-[#0050A0]">{formData.university} Unit</strong> will contact you on{' '}
                  <strong className="text-[#121820] tabular-nums">{formData.phone || formData.email}</strong> shortly.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-[#FCECED] text-[#D90416] text-[13px] px-3.5 py-2.5 rounded-[3px] border border-[#F5C2C7]">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="hd-name" className={labelClass}>
                  Full Name <span className="text-[#D90416]">*</span>
                </label>
                <input
                  id="hd-name"
                  type="text"
                  required
                  placeholder="e.g. Md Tariq Anwer"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hd-phone" className={labelClass}>
                    Phone / WhatsApp <span className="text-[#D90416]">*</span>
                  </label>
                  <input
                    id="hd-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="hd-email" className={labelClass}>
                    Email Address
                  </label>
                  <input
                    id="hd-email"
                    type="email"
                    placeholder="student@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hd-university" className={labelClass}>
                    Target University
                  </label>
                  <div className="relative">
                    <select
                      id="hd-university"
                      value={formData.university}
                      onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                      className={`${inputClass} appearance-none pr-9 cursor-pointer`}
                    >
                      <option value="MANUU">MANUU (Hyderabad)</option>
                      <option value="JMI">Jamia Millia Islamia (New Delhi)</option>
                      <option value="AMU">AMU (Aligarh)</option>
                      <option value="JNU">JNU (New Delhi)</option>
                      <option value="DU">Delhi University</option>
                      <option value="HCU">University of Hyderabad</option>
                      <option value="Patna University">Patna University</option>
                      <option value="Other">Other Premier University</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#4E5A68] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label htmlFor="hd-type" className={labelClass}>
                    Assistance Type
                  </label>
                  <div className="relative">
                    <select
                      id="hd-type"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className={`${inputClass} appearance-none pr-9 cursor-pointer`}
                    >
                      <option value="CUET Coaching / Entrance Support">CUET Coaching Support</option>
                      <option value="Admission Form Help">Admission Form Help</option>
                      <option value="Hostel & Accommodation">Hostel &amp; Accommodation</option>
                      <option value="One-to-One Mentorship">One-to-One Mentorship</option>
                      <option value="Financial Aid / Scholarship">Financial Aid / Scholarship</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#4E5A68] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="hd-message" className={labelClass}>
                  Query / Course Stream
                </label>
                <textarea
                  id="hd-message"
                  rows={3}
                  placeholder="Share your preferred course, subjects, or questions for our mentors..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-5 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Submit Helpdesk Request
                    </>
                  )}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#4E5A68]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#008830]" />
                  <span>Confidential student support under The ShED Forum Welfare Charter</span>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
