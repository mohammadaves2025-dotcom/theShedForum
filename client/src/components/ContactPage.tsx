import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { ApiService } from '../services/api';
import { PageHeroBanner } from './PageHeroBanner';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    university: 'General Inquiry',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await ApiService.submitContact(formData);
      setSubmitted(true);
    } catch {
      alert('Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <PageHeroBanner
        image="/images/hero/slide-1-classroom.jpg"
        badgeText="Contact Us"
        subtitle="Reach our central helpdesk, campus coordinators, and regional teams."
        alt="The ShED Forum Community and Scholars"
      />

      <section className="py-14 sm:py-20">
        <div className="editorial-shell grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Offices & Chapters */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl text-[#121820] pb-3 border-b-2 border-[#121820]">
                Locate Us
              </h2>

              <div className="space-y-3 pb-6 border-b border-[#E8ECF0]">
                <h3 className="font-display text-xl text-[#121820]">
                  New Delhi National Coordination Desk
                </h3>
                <p className="font-reading text-[14.5px] text-[#4E5A68]">
                  ShED Forum Secretariat, Jamia Nagar, Okhla, New Delhi – 110025
                </p>
                <div className="space-y-1.5 text-[13px] text-[#3B4654] pt-1">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#0050A0]" />
                    <a href="mailto:theshedforum@gmail.com" className="font-semibold text-[#0050A0] hover:underline">
                      theshedforum@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#008830]" />
                    <span className="tabular-nums font-medium">+91 98710 00000</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#4E5A68]">
                    <Clock className="w-4 h-4" />
                    <span>Mon – Sat, 9:00 AM – 7:00 PM IST</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-xl text-[#121820]">
                  Seemanchal Regional Desk (Bihar)
                </h3>
                <p className="font-reading text-[14.5px] text-[#4E5A68]">
                  Katihar &amp; Kishanganj District Coordination Units, Bihar
                </p>
                <div className="space-y-1.5 text-[13px] text-[#3B4654] pt-1">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#0050A0]" />
                    <a href="mailto:seemanchal@theshedforum.org" className="font-semibold text-[#0050A0] hover:underline">
                      seemanchal@theshedforum.org
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#D90416] shrink-0 mt-0.5" />
                    <span>Katihar, Purnea, Araria, Kishanganj, Malda &amp; Murshidabad</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#008830]">
                Active University Chapters
              </h3>
              <ul className="divide-y divide-[#E8ECF0] border-y border-[#E8ECF0] text-[13px]">
                {[
                  { name: 'MANUU Hyderabad', meta: 'Est. 2018 • 200+ Scholars' },
                  { name: 'JMI New Delhi', meta: 'Est. 2021 • 170+ Scholars' },
                  { name: 'AMU Aligarh', meta: 'Est. 2022 • 220+ Scholars' },
                  { name: 'JNU, DU, HCU & Patna Univ.', meta: 'Active Admission Desks' }
                ].map((u) => (
                  <li key={u.name} className="py-3 flex items-center justify-between gap-4">
                    <span className="font-semibold text-[#121820]">{u.name}</span>
                    <span className="text-[#4E5A68] tabular-nums">{u.meta}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2 pb-3 border-b-2 border-[#121820]">
              <h2 className="font-display text-2xl sm:text-3xl text-[#121820]">
                Send Us a Message
              </h2>
            </div>

            <p className="font-reading text-[15px] text-[#4E5A68]">
              Write directly to{' '}
              <a href="mailto:theshedforum@gmail.com" className="font-semibold text-[#0050A0] hover:underline">
                theshedforum@gmail.com
              </a>{' '}
              or submit your query using the form below. All student guidance is 100% free.
            </p>

            <div className="bg-[#F4F6F9] border border-[#D6DCE3] rounded-[6px] p-6 sm:p-8">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#008830] mx-auto" />
                  <h3 className="font-display text-2xl text-[#121820]">Message Sent</h3>
                  <p className="font-reading text-[15px] text-[#4E5A68] max-w-md mx-auto">
                    Thank you for reaching out. Our student coordination desk will review your inquiry and respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        university: 'General Inquiry',
                        message: ''
                      });
                    }}
                    className="px-5 py-2.5 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#121820] mb-1.5">
                      Full Name <span className="text-[#D90416]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Md Tariq Anwer"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white rounded-[3px] border border-[#C5CED8] text-[14px] focus:border-[#0050A0] outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#121820] mb-1.5">
                        Phone / WhatsApp <span className="text-[#D90416]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-white rounded-[3px] border border-[#C5CED8] text-[14px] focus:border-[#0050A0] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#121820] mb-1.5">
                        Email Address <span className="text-[#D90416]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="yourname@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-white rounded-[3px] border border-[#C5CED8] text-[14px] focus:border-[#0050A0] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#121820] mb-1.5">
                      Inquiry Category <span className="text-[#D90416]">*</span>
                    </label>
                    <select
                      value={formData.university}
                      onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                      className="w-full px-4 py-3 bg-white rounded-[3px] border border-[#C5CED8] text-[14px] focus:border-[#0050A0] outline-none transition-colors"
                    >
                      <option value="General Inquiry">General Community Inquiry</option>
                      <option value="CUET & SCG Coaching">Free CUET Entrance Coaching &amp; Guidance</option>
                      <option value="Campus Admission Guidance">Central University Admission &amp; Hostel Aid</option>
                      <option value="1-on-1 Mentorship">Senior Scholar Mentorship &amp; Career Guidance</option>
                      <option value="Spoken English Bootcamp">Spoken English &amp; Soft Skills Bootcamp</option>
                      <option value="Alumni Placement Network">ShED Alumni Network &amp; Corporate Placements</option>
                      <option value="Volunteer / Donate">Volunteer / Support The Forum</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#121820] mb-1.5">
                      Message <span className="text-[#D90416]">*</span>
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Describe your query regarding university admissions, coaching batches, or campus helpdesk..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-white rounded-[3px] border border-[#C5CED8] text-[14px] focus:border-[#0050A0] outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-4 h-4 text-white" />
                    <span>{loading ? 'Submitting...' : 'Submit Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
