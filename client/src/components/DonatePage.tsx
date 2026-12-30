import React, { useState } from 'react';
import { Copy, CheckCheck, Shield, QrCode, Heart } from 'lucide-react';
import { PageHeroBanner } from './PageHeroBanner';

export const DonatePage: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copy = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const CopyBtn = ({ value, label }: { value: string; label: string }) => (
    <button
      type="button"
      onClick={() => copy(value, label)}
      className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-[#EBF2FA] hover:bg-[#D9E6F5] text-[#0050A0] text-[11px] font-semibold transition-colors cursor-pointer"
      title="Copy"
    >
      {copiedField === label ? (
        <>
          <CheckCheck className="w-3 h-3 text-[#008830]" /> Copied
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" /> Copy
        </>
      )}
    </button>
  );

  return (
    <div className="bg-white min-h-screen">
      <PageHeroBanner
        image="/images/hero/slide-2-students.jpg"
        badgeText="Support Our Scholars"
        subtitle="Every contribution funds free CUET coaching, study materials, and emergency student grants."
        alt="Support The ShED Forum"
      />

      {/* Impact Strip */}
      <section className="bg-[#F4F6F9] border-b border-[#D6DCE3]">
        <div className="editorial-shell py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#D6DCE3]">
          {[
            { amount: '₹500', impact: 'Funds a student’s one-to-one mentorship session.', color: 'text-[#0050A0]' },
            { amount: '₹2,000', impact: 'Covers printed study modules for an entire month.', color: 'text-[#008830]' },
            { amount: '₹10,000', impact: 'Sponsors a scholar’s guidance for a full semester.', color: 'text-[#D90416]' }
          ].map((item, idx) => (
            <div key={item.amount} className={idx > 0 ? 'pt-6 sm:pt-0 sm:pl-8' : ''}>
              <div className={`font-display text-3xl sm:text-4xl tabular-nums ${item.color}`}>
                {item.amount}
              </div>
              <p className="font-reading text-[14.5px] text-[#4E5A68] mt-1.5">{item.impact}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bank & UPI Details */}
      <section className="py-14 sm:py-20">
        <div className="editorial-shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Bank Transfer */}
          <div className="lg:col-span-7 space-y-6">
            <div className="pb-3 border-b-2 border-[#121820]">
              <h2 className="font-display text-2xl sm:text-3xl text-[#121820]">
                Direct Bank Transfer (NEFT / IMPS / RTGS)
              </h2>
            </div>

            <div className="divide-y divide-[#E8ECF0] border-b border-[#E8ECF0]">
              {[
                { label: 'Account Name', value: 'The ShED Forum', key: 'accname' },
                { label: 'Account Number', value: '12345678901234', key: 'accno' },
                { label: 'IFSC Code', value: 'SBIN0012345', key: 'ifsc' },
                { label: 'Bank Name', value: 'State Bank of India', key: 'bank' },
                { label: 'Branch', value: 'Kishanganj Branch, Bihar — 855107', key: 'branch' },
                { label: 'Account Type', value: 'Current Account', key: 'type' }
              ].map(({ label, value, key }) => (
                <div key={key} className="py-3.5 flex items-center justify-between gap-4">
                  <span className="text-[13px] font-medium text-[#4E5A68]">{label}</span>
                  <div className="flex items-center justify-end gap-1">
                    <span className="text-[14px] font-semibold text-[#121820] text-right tabular-nums">
                      {value}
                    </span>
                    <CopyBtn value={value} label={key} />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#EBF2FA] border border-[#BFD4EC] rounded-[4px] p-4 flex items-start gap-3">
              <Shield className="w-4 h-4 text-[#0050A0] shrink-0 mt-0.5" />
              <p className="text-[13px] leading-relaxed text-[#1E3A5F]">
                After transferring, email your transaction receipt to{' '}
                <a href="mailto:theshedforum@gmail.com" className="font-bold text-[#0050A0] hover:underline">
                  theshedforum@gmail.com
                </a>{' '}
                for official acknowledgment and receipt.
              </p>
            </div>
          </div>

          {/* UPI & QR */}
          <div className="lg:col-span-5 space-y-6">
            <div className="pb-3 border-b-2 border-[#121820]">
              <h2 className="font-display text-2xl sm:text-3xl text-[#121820]">
                UPI &amp; QR Code
              </h2>
            </div>

            <div className="divide-y divide-[#E8ECF0] border-b border-[#E8ECF0]">
              {[
                { label: 'Primary UPI ID', value: 'theshedforum@sbi', key: 'upi1' },
                { label: 'Alternate UPI ID', value: 'shedforum@ybl', key: 'upi2' }
              ].map(({ label, value, key }) => (
                <div key={key} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#4E5A68]">
                      {label}
                    </div>
                    <div className="text-[15px] font-bold text-[#121820] mt-0.5">{value}</div>
                  </div>
                  <CopyBtn value={value} label={key} />
                </div>
              ))}
            </div>

            <div className="bg-[#F4F6F9] border border-[#D6DCE3] rounded-[6px] p-6 flex items-center gap-5">
              <div className="w-24 h-24 rounded-[4px] border border-dashed border-[#A6B2C0] bg-white flex flex-col items-center justify-center shrink-0 text-[#4E5A68]">
                <QrCode className="w-9 h-9 text-[#0050A0] opacity-50" />
                <span className="text-[10px] font-semibold mt-1">Coming Soon</span>
              </div>
              <div className="space-y-1.5 text-[13px] text-[#4E5A68]">
                <div className="font-semibold text-[#121820]">Supported Apps</div>
                <p>Google Pay, PhonePe, Paytm, BHIM, and Amazon Pay.</p>
                <p className="text-[12px] text-[#008830] font-medium">
                  Add note: “Donation — The ShED Forum”
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-start gap-2.5 text-[12.5px] text-[#4E5A68]">
              <Heart className="w-4 h-4 text-[#D90416] shrink-0 mt-0.5" />
              <p>
                Donations may be eligible for income tax deduction under <strong>Section 80G</strong>. Write to us to request an official receipt.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
