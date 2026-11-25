import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  MapPin,
  MessageSquare,
  Send,
  Clock,
  ExternalLink,
  AlertCircle
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language.startsWith('en');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    device: '',
    service: '',
    issue: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const fullAddress =
    'Jl. Digital Nusantara No. 18, Kelurahan Manahan, Kecamatan Banjarsari, Kota Surakarta, Jawa Tengah 57139';

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    fullAddress
  )}`;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = t('contact.errors.name') || 'Nama lengkap wajib diisi.';
    }
    if (!formData.phone.trim() || formData.phone.length < 9) {
      errs.phone = t('contact.errors.phone') || 'Nomor WhatsApp valid wajib diisi.';
    }
    if (!formData.device.trim()) {
      errs.device = t('contact.errors.device') || 'Kategori/model perangkat wajib diisi.';
    }
    if (!formData.service) {
      errs.service = t('contact.errors.service') || 'Pilih layanan yang Anda perlukan.';
    }
    if (!formData.issue.trim() || formData.issue.trim().length < 10) {
      errs.issue = t('contact.errors.issue') || 'Uraian kendala wajib diisi minimal 10 karakter.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    const message = isEn
      ? `Hello SkyNet Solusindo, I would like to consult about computer/laptop repair services:
- *Name:* ${formData.name.trim()}
- *WhatsApp No:* ${formData.phone.trim()}
- *Device:* ${formData.device.trim()}
- *Service:* ${formData.service}
- *Issue Description:* ${formData.issue.trim()}

Please provide information on schedule and next steps. Thank you.`
      : `Halo SkyNet Solusindo, saya ingin konsultasi servis komputer/laptop:
- *Nama:* ${formData.name.trim()}
- *No. WhatsApp:* ${formData.phone.trim()}
- *Perangkat:* ${formData.device.trim()}
- *Layanan:* ${formData.service}
- *Uraian Kendala:* ${formData.issue.trim()}

Mohon informasi jadwal penanganan dan tindak lanjutnya. Terima kasih.`;

    const waUrl = `https://wa.me/6285868140539?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      setSubmitting(false);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  return (
    <section id="contact" className="py-24 sm:py-28 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header with Staggered Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C47745]/10 border border-[#C47745]/30 text-[#C47745] text-xs font-mono font-medium uppercase tracking-wider mb-4"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t('contact.badge')}</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] dark:text-[#F4F0E8] font-serif tracking-tight mb-5">
            {t('contact.title')}
          </h2>
          <p className="text-base sm:text-lg text-[#77736D] dark:text-[#9A968F] leading-relaxed">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        {/* 2-Column Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column: Workshop Information Card */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm">
              <h3 className="text-xl font-bold text-[#171717] dark:text-[#F4F0E8] mb-2">
                {t('contact.companyName')}
              </h3>
              <p className="text-xs text-[#77736D] dark:text-[#9A968F] mb-6">
                {t('contact.businessType')}
              </p>

              <div className="space-y-5 text-sm">
                {/* Physical Address */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl bg-[#C47745]/10 text-[#C47745] flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-semibold uppercase text-[#77736D] dark:text-[#9A968F] mb-1">
                      {t('contact.addressTitle')}
                    </div>
                    <div className="text-xs text-[#171717] dark:text-[#F4F0E8] leading-relaxed mb-2.5">
                      {t('contact.address')}
                    </div>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C47745] hover:underline"
                    >
                      <span>{t('contact.mapsBtn')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5 pt-4 border-t border-[#E2DACD] dark:border-[#2A2A2A]">
                  <div className="p-2.5 rounded-2xl bg-[#C47745]/10 text-[#C47745] flex-shrink-0 mt-0.5">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-semibold uppercase text-[#77736D] dark:text-[#9A968F] mb-1">
                      {t('contact.waTitle')}
                    </div>
                    <div className="text-sm font-bold font-mono text-[#171717] dark:text-[#F4F0E8] mb-2">
                      {t('contact.waNumber')}
                    </div>
                    <a
                      href={
                        isEn
                          ? 'https://wa.me/6285868140539?text=Hello%20SkyNet%20Solusindo%2C%20I%20would%20like%20to%20consult%20regarding%20computer%2Flaptop%20repair%20services.'
                          : 'https://wa.me/6285868140539?text=Halo%20SkyNet%20Solusindo%2C%20saya%20ingin%20konsultasi%20mengenai%20servis%20komputer%2Flaptop.'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C47745] hover:underline"
                    >
                      <span>{t('contact.waDirectBtn')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-3.5 pt-4 border-t border-[#E2DACD] dark:border-[#2A2A2A]">
                  <div className="p-2.5 rounded-2xl bg-[#C47745]/10 text-[#C47745] flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-semibold uppercase text-[#77736D] dark:text-[#9A968F] mb-1">
                      {t('contact.hoursTitle')}
                    </div>
                    <div className="text-xs text-[#171717] dark:text-[#F4F0E8] leading-relaxed">
                      {t('contact.hours')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Consultation & Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-5 sm:p-10 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-lg">
              <h3 className="text-2xl font-bold text-[#171717] dark:text-[#F4F0E8] mb-2 font-serif">
                {t('contact.formTitle')}
              </h3>
              <p className="text-xs text-[#77736D] dark:text-[#9A968F] mb-8 leading-relaxed">
                {t('contact.formSubtitle')}
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] dark:text-[#F4F0E8] mb-2">
                      {t('contact.nameLabel')} <span className="text-[#C47745]">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t('contact.namePlaceholder')}
                      className={`w-full px-4 py-3 rounded-2xl bg-[#F4F0E8] dark:bg-[#222222] border text-xs text-[#171717] dark:text-[#F4F0E8] focus:outline-none focus:border-[#C47745] ${errors.name ? 'border-rose-500' : 'border-[#E2DACD] dark:border-[#2A2A2A]'
                        }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] dark:text-[#F4F0E8] mb-2">
                      {t('contact.phoneLabel')} <span className="text-[#C47745]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={t('contact.phonePlaceholder')}
                      className={`w-full px-4 py-3 rounded-2xl bg-[#F4F0E8] dark:bg-[#222222] border text-xs text-[#171717] dark:text-[#F4F0E8] focus:outline-none focus:border-[#C47745] ${errors.phone ? 'border-rose-500' : 'border-[#E2DACD] dark:border-[#2A2A2A]'
                        }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Device & Service Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] dark:text-[#F4F0E8] mb-2">
                      {t('contact.deviceLabel')} <span className="text-[#C47745]">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.device}
                      onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                      placeholder={t('contact.devicePlaceholder')}
                      className={`w-full px-4 py-3 rounded-2xl bg-[#F4F0E8] dark:bg-[#222222] border text-xs text-[#171717] dark:text-[#F4F0E8] focus:outline-none focus:border-[#C47745] ${errors.device ? 'border-rose-500' : 'border-[#E2DACD] dark:border-[#2A2A2A]'
                        }`}
                    />
                    {errors.device && (
                      <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.device}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] dark:text-[#F4F0E8] mb-2">
                      {t('contact.serviceLabel')} <span className="text-[#C47745]">*</span>
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className={`w-full px-4 py-3 rounded-2xl bg-[#F4F0E8] dark:bg-[#222222] border text-xs text-[#171717] dark:text-[#F4F0E8] focus:outline-none focus:border-[#C47745] ${errors.service ? 'border-rose-500' : 'border-[#E2DACD] dark:border-[#2A2A2A]'
                        }`}
                    >
                      <option value="">{t('contact.servicePlaceholder')}</option>
                      <option value={t('contact.serviceOptions.laptop')}>{t('contact.serviceOptions.laptop')}</option>
                      <option value={t('contact.serviceOptions.pc')}>{t('contact.serviceOptions.pc')}</option>
                      <option value={t('contact.serviceOptions.upgrade')}>{t('contact.serviceOptions.upgrade')}</option>
                      <option value={t('contact.serviceOptions.os')}>{t('contact.serviceOptions.os')}</option>
                      <option value={t('contact.serviceOptions.virus')}>{t('contact.serviceOptions.virus')}</option>
                      <option value={t('contact.serviceOptions.thermal')}>{t('contact.serviceOptions.thermal')}</option>
                      <option value={t('contact.serviceOptions.troubleshoot')}>{t('contact.serviceOptions.troubleshoot')}</option>
                    </select>
                    {errors.service && (
                      <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Problem Description */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717] dark:text-[#F4F0E8] mb-2">
                    {t('contact.issueLabel')} <span className="text-[#C47745]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={formData.issue}
                    onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                    placeholder={t('contact.issuePlaceholder')}
                    className={`w-full px-4 py-3 rounded-2xl bg-[#F4F0E8] dark:bg-[#222222] border text-xs text-[#171717] dark:text-[#F4F0E8] focus:outline-none focus:border-[#C47745] ${errors.issue ? 'border-rose-500' : 'border-[#E2DACD] dark:border-[#2A2A2A]'
                      }`}
                  />
                  {errors.issue && (
                    <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.issue}</span>
                    </p>
                  )}
                </div>

                {/* Disclaimer */}
                <p className="text-[11px] text-[#77736D] dark:text-[#9A968F] italic leading-relaxed">
                  {t('contact.disclaimer')}
                </p>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] bg-[#C47745] hover:bg-[#AF6434] shadow-warm-md transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? t('contact.submitting') : t('contact.submitBtn')}</span>
                </button>
              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
