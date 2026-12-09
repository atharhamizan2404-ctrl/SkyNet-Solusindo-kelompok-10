import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Calculator,
  CheckSquare,
  Square,
  MessageSquare,
  Info,
  Laptop,
  Monitor,
  Wrench,
  Tag
} from 'lucide-react';
import {
  LAPTOP_SERVICES,
  PC_SERVICES,
  COMPLEXITY_TIERS,
  ServiceDefinition
} from '../data/pricingConfig';

export const PriceEstimatorSection: React.FC = () => {
  const { i18n } = useTranslation();
  const isEn = i18n.language.startsWith('en');

  // Device type state
  const [deviceType, setDeviceType] = useState<'laptop' | 'pc'>('laptop');

  // Active selected service IDs for Laptop & PC respectively
  const [selectedLaptopIds, setSelectedLaptopIds] = useState<string[]>(['laptop_cleaning_thermal']);
  const [selectedPcIds, setSelectedPcIds] = useState<string[]>(['pc_cleaning_thermal']);

  // Complexity tier
  const [complexity, setComplexity] = useState<'light' | 'standard' | 'heavy'>('light');

  // Selected sparepart options
  const [selectedSpareparts, setSelectedSpareparts] = useState<Record<string, string>>({
    laptop_ssd_upgrade: 'ssd_256gb',
    laptop_ram_upgrade: 'ram_8gb',
    pc_ssd_upgrade: 'ssd_pc_256gb',
    pc_ram_upgrade: 'ram_pc_8gb',
  });

  // Choose the active database based on selected device
  const currentServicesList: ServiceDefinition[] = useMemo(() => {
    return deviceType === 'laptop' ? LAPTOP_SERVICES : PC_SERVICES;
  }, [deviceType]);

  const activeSelectedIds = deviceType === 'laptop' ? selectedLaptopIds : selectedPcIds;

  // Toggle service selection
  const toggleService = (id: string) => {
    if (deviceType === 'laptop') {
      setSelectedLaptopIds((prev) => {
        if (prev.includes(id)) {
          if (prev.length === 1) return prev; // Keep at least one
          return prev.filter((item) => item !== id);
        }
        return [...prev, id];
      });
    } else {
      setSelectedPcIds((prev) => {
        if (prev.includes(id)) {
          if (prev.length === 1) return prev;
          return prev.filter((item) => item !== id);
        }
        return [...prev, id];
      });
    }
  };

  // Multiplier from complexity
  const complexityTier = useMemo(() => {
    return COMPLEXITY_TIERS.find((c) => c.id === complexity) || COMPLEXITY_TIERS[0];
  }, [complexity]);

  // Formatter
  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat(isEn ? 'en-US' : 'id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  // Calculations
  const calculation = useMemo(() => {
    let laborMinTotal = 0;
    let laborMaxTotal = 0;
    let sparepartMinTotal = 0;
    let sparepartMaxTotal = 0;

    const selectedItems: {
      service: ServiceDefinition;
      laborMin: number;
      laborMax: number;
      sparepartName?: string;
      sparepartMin: number;
      sparepartMax: number;
    }[] = [];

    activeSelectedIds.forEach((id) => {
      const s = currentServicesList.find((srv) => srv.id === id);
      if (!s) return;

      const laborMin = Math.round(s.laborMin * complexityTier.multiplier);
      const laborMax = Math.round(s.laborMax * complexityTier.multiplier);
      laborMinTotal += laborMin;
      laborMaxTotal += laborMax;

      let spMin = 0;
      let spMax = 0;
      let spName: string | undefined = undefined;

      if (s.hasSparepart && s.sparepartOptions) {
        const chosenOptionId = selectedSpareparts[s.id] || s.sparepartOptions[0]?.id;
        const opt = s.sparepartOptions.find((o) => o.id === chosenOptionId);
        if (opt) {
          spMin = opt.minPrice;
          spMax = opt.maxPrice;
          spName = isEn ? (opt.nameEn || opt.name) : opt.name;
          sparepartMinTotal += spMin;
          sparepartMaxTotal += spMax;
        }
      }

      selectedItems.push({
        service: s,
        laborMin,
        laborMax,
        sparepartName: spName,
        sparepartMin: spMin,
        sparepartMax: spMax,
      });
    });

    const totalMin = laborMinTotal + sparepartMinTotal;
    const totalMax = laborMaxTotal + sparepartMaxTotal;

    return {
      selectedItems,
      laborMinTotal,
      laborMaxTotal,
      sparepartMinTotal,
      sparepartMaxTotal,
      totalMin,
      totalMax,
    };
  }, [activeSelectedIds, currentServicesList, complexityTier, selectedSpareparts, isEn]);

  // WhatsApp quotation link
  const getWhatsAppQuotationLink = () => {
    const deviceName = isEn
      ? (deviceType === 'laptop' ? 'Laptop / Notebook' : 'Desktop Computer / PC')
      : (deviceType === 'laptop' ? 'Laptop / Notebook' : 'Komputer / PC Desktop');

    const tierName = isEn ? complexityTier.nameEn : complexityTier.name;

    const itemsSummary = calculation.selectedItems
      .map((i, idx) => {
        const sName = isEn ? i.service.nameEn : i.service.name;
        const laborLabel = isEn ? 'Labor Cost' : 'Biaya Jasa';
        const partLabel = isEn ? 'Component' : 'Komponen';
        const noteLabel = isEn ? 'Component Note' : 'Catatan Komponen';
        const spNote = isEn ? (i.service.sparepartNoteEn || i.service.sparepartNote) : i.service.sparepartNote;

        return `${idx + 1}. *${sName}*\n   - ${laborLabel}: ${formatRupiah(i.laborMin)} – ${formatRupiah(i.laborMax)}${
          i.sparepartName && i.sparepartMax > 0
            ? `\n   - ${partLabel} (${i.sparepartName}): ${formatRupiah(i.sparepartMin)} – ${formatRupiah(i.sparepartMax)}`
            : i.service.hasSparepart && spNote
            ? `\n   - ${noteLabel}: ${spNote}`
            : ''
        }`;
      })
      .join('\n');

    const message = isEn
      ? `Hello SkyNet Solusindo, I generated an estimate using the Price Estimator on your website:
- *Device:* ${deviceName}
- *Difficulty Tier:* ${tierName}

*Selected Services:*
${itemsSummary}

*Estimated Pricing Breakdown:*
- Labor Cost Subtotal: ${formatRupiah(calculation.laborMinTotal)} – ${formatRupiah(calculation.laborMaxTotal)}
${
  calculation.sparepartMaxTotal > 0
    ? `- Spare Parts Subtotal: ${formatRupiah(calculation.sparepartMinTotal)} – ${formatRupiah(calculation.sparepartMaxTotal)}\n`
    : ''
}- *Estimated Total:* ${formatRupiah(calculation.totalMin)} – ${formatRupiah(calculation.totalMax)}

Please let me know diagnostic appointment availability and confirmation for my device. Thank you.`
      : `Halo SkyNet Solusindo, saya menggunakan Kalkulator Estimasi Biaya di website:
- *Perangkat:* ${deviceName}
- *Tingkat Pengerjaan:* ${tierName}

*Rincian Layanan yang Dipilih:*
${itemsSummary}

*Total Estimasi Awal:*
- Subtotal Biaya Jasa: ${formatRupiah(calculation.laborMinTotal)} – ${formatRupiah(calculation.laborMaxTotal)}
${
  calculation.sparepartMaxTotal > 0
    ? `- Subtotal Sparepart: ${formatRupiah(calculation.sparepartMinTotal)} – ${formatRupiah(calculation.sparepartMaxTotal)}\n`
    : ''
}- *Total Keseluruhan (Estimasi):* ${formatRupiah(calculation.totalMin)} – ${formatRupiah(calculation.totalMax)}

Mohon informasi ketersediaan jadwal diagnosa langsung dan konfirmasi estimasi untuk unit saya. Terima kasih.`;

    return `https://wa.me/6285868140539?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="calculator" className="py-24 sm:py-28 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Smooth Reveal */}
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
            <Calculator className="w-3.5 h-3.5" />
            <span>{isEn ? 'Device-Specific Cost Estimator' : 'Kalkulator Estimasi Biaya Laptop & PC'}</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] dark:text-[#F4F0E8] font-serif tracking-tight mb-5">
            {isEn ? 'Tailored Pricing for Laptop & Desktop PC' : 'Estimasi Terpisah Khusus Laptop & PC Desktop'}
          </h2>
          <p className="text-base sm:text-lg text-[#77736D] dark:text-[#9A968F] leading-relaxed">
            {isEn
              ? 'Different architectures have distinct repair procedures. Choose your device below for tailored labor and hardware part pricing.'
              : 'Struktur dan tingkat kesulitan laptop dan PC berbeda. Pilih jenis perangkat Anda untuk melihat estimasi biaya jasa dan komponen yang relevan.'}
          </p>
        </motion.div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Controls */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            
            {/* Step 1: Device Switcher (Laptop vs PC) */}
            <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C47745]">
                  {isEn ? 'Step 1' : 'Langkah 1'}
                </span>
                <span className="text-xs text-[#77736D] dark:text-[#9A968F] font-mono">
                  {isEn ? 'Device Architecture' : 'Pilih Arsitektur Perangkat'}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#171717] dark:text-[#F4F0E8] mb-4">
                {isEn ? 'Select Device Category' : 'Pilih Kategori Perangkat'}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setDeviceType('laptop')}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 ${
                    deviceType === 'laptop'
                      ? 'bg-[#C47745] text-[#F4F0E8] border-[#C47745] shadow-sm'
                      : 'bg-[#F4F0E8] dark:bg-[#222222] text-[#171717] dark:text-[#F4F0E8] border-[#E2DACD] dark:border-[#2A2A2A] hover:border-[#C47745]/40'
                  }`}
                >
                  <div className={`p-2 rounded-xl ${deviceType === 'laptop' ? 'bg-white/20' : 'bg-[#EFE9DF] dark:bg-[#1A1A1A]'}`}>
                    <Laptop className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Laptop / Notebook</div>
                    <div className={`text-[11px] ${deviceType === 'laptop' ? 'text-[#F4F0E8]/80' : 'text-[#77736D] dark:text-[#9A968F]'}`}>
                      {isEn ? 'Laptop Service & Spare Parts Catalog' : 'Database Tarif & Komponen Laptop'}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeviceType('pc')}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 ${
                    deviceType === 'pc'
                      ? 'bg-[#C47745] text-[#F4F0E8] border-[#C47745] shadow-sm'
                      : 'bg-[#F4F0E8] dark:bg-[#222222] text-[#171717] dark:text-[#F4F0E8] border-[#E2DACD] dark:border-[#2A2A2A] hover:border-[#C47745]/40'
                  }`}
                >
                  <div className={`p-2 rounded-xl ${deviceType === 'pc' ? 'bg-white/20' : 'bg-[#EFE9DF] dark:bg-[#1A1A1A]'}`}>
                    <Monitor className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">{isEn ? 'Desktop Computer / PC' : 'Komputer / PC Desktop'}</div>
                    <div className={`text-[11px] ${deviceType === 'pc' ? 'text-[#F4F0E8]/80' : 'text-[#77736D] dark:text-[#9A968F]'}`}>
                      {isEn ? 'Desktop PC Service & Spare Parts Catalog' : 'Database Tarif & Komponen Desktop'}
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Step 2: Complexity / Condition Tier */}
            <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C47745]">
                  {isEn ? 'Step 2' : 'Langkah 2'}
                </span>
                <span className="text-xs text-[#77736D] dark:text-[#9A968F] font-mono">
                  {isEn ? 'Difficulty Tier' : 'Tingkat Kerumitan Pengerjaan'}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#171717] dark:text-[#F4F0E8] mb-2">
                {isEn ? 'Damage Level / Difficulty' : 'Tingkat Kesulitan Kendala'}
              </h3>
              <p className="text-xs text-[#77736D] dark:text-[#9A968F] mb-4">
                {isEn
                  ? 'Standard cases use base rates. Liquid corrosion, damaged traces, or stripped screws apply complexity adjustments.'
                  : 'Kerusakan normal menggunakan tarif dasar. Kasus korosi air, baut dol, atau jalur terbakar menggunakan penyesuaian teknis.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {COMPLEXITY_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setComplexity(tier.id)}
                    className={`py-3 px-3 rounded-2xl text-xs font-semibold border text-left transition-all ${
                      complexity === tier.id
                        ? 'bg-[#C47745]/15 border-[#C47745] text-[#C47745] font-bold shadow-sm'
                        : 'bg-[#F4F0E8]/60 dark:bg-[#222222] border-[#E2DACD] dark:border-[#2A2A2A] text-[#77736D] dark:text-[#9A968F] hover:border-[#C47745]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{isEn ? tier.nameEn : tier.name}</span>
                      <span className="text-[10px] font-mono opacity-80">
                        {tier.multiplier === 1.0 ? '1.0x' : `${tier.multiplier}x`}
                      </span>
                    </div>
                    <div className="text-[10px] font-normal text-[#77736D] dark:text-[#9A968F] mt-1 line-clamp-2">
                      {isEn ? tier.descEn : tier.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Multi-select Service Catalog */}
            <div className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C47745]">
                  {isEn ? 'Step 3' : 'Langkah 3'}
                </span>
                <span className="text-xs text-[#77736D] dark:text-[#9A968F] font-mono">
                  {isEn
                    ? (deviceType === 'laptop' ? 'Laptop Services' : 'Desktop PC Services')
                    : (deviceType === 'laptop' ? 'Layanan Laptop' : 'Layanan PC Desktop')}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#171717] dark:text-[#F4F0E8] mb-1">
                {isEn ? 'Select Services (Multi-Select Enabled)' : 'Pilih Layanan (Bisa Lebih dari Satu)'}
              </h3>
              <p className="text-xs text-[#77736D] dark:text-[#9A968F] mb-5">
                {isEn
                  ? 'Click to select or unselect. Labor costs and hardware spare parts are itemized transparently.'
                  : 'Klik untuk memilih atau membatalkan. Biaya jasa dan estimasi harga suku cadang tertera secara transparan.'}
              </p>

              <div className="space-y-3.5">
                {currentServicesList.map((service) => {
                  const isChecked = activeSelectedIds.includes(service.id);
                  const minLabor = Math.round(service.laborMin * complexityTier.multiplier);
                  const maxLabor = Math.round(service.laborMax * complexityTier.multiplier);
                  const sName = isEn ? service.nameEn : service.name;
                  const sDesc = isEn ? service.descriptionEn : service.description;
                  const sNote = isEn ? (service.sparepartNoteEn || service.sparepartNote) : service.sparepartNote;

                  return (
                    <div
                      key={service.id}
                      className={`p-4 rounded-2xl border transition-all ${
                        isChecked
                          ? 'bg-[#C47745]/10 border-[#C47745] shadow-sm'
                          : 'bg-[#F4F0E8]/50 dark:bg-[#222222]/50 border-[#E2DACD] dark:border-[#2A2A2A] hover:border-[#C47745]/40'
                      }`}
                    >
                      <div
                        onClick={() => toggleService(service.id)}
                        className="cursor-pointer flex items-start justify-between gap-3"
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 text-[#C47745]">
                            {isChecked ? (
                              <CheckSquare className="w-4 h-4" />
                            ) : (
                              <Square className="w-4 h-4 text-[#77736D]" />
                            )}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#171717] dark:text-[#F4F0E8]">
                              {sName}
                            </div>
                            <div className="text-xs text-[#77736D] dark:text-[#9A968F] mt-1 leading-relaxed">
                              {sDesc}
                            </div>
                          </div>
                        </div>

                        <div className="text-right whitespace-nowrap pl-2">
                          <div className="text-[10px] font-mono uppercase text-[#77736D] dark:text-[#9A968F]">
                            {isEn ? 'Labor Cost' : 'Biaya Jasa'}
                          </div>
                          <div className="text-xs font-mono font-bold text-[#C47745]">
                            {formatRupiah(minLabor)} – {formatRupiah(maxLabor)}
                          </div>
                        </div>
                      </div>

                      {/* Sparepart Options / Notes */}
                      {isChecked && service.hasSparepart && (
                        <div className="mt-3.5 pt-3 border-t border-[#C47745]/20 text-xs">
                          {service.sparepartOptions ? (
                            <div>
                              <div className="font-semibold text-xs text-[#171717] dark:text-[#F4F0E8] mb-2 flex items-center gap-1.5">
                                <Tag className="w-3.5 h-3.5 text-[#C47745]" />
                                <span>{isEn ? 'Component Option (Itemized Separately from Labor):' : 'Pilihan Unit Komponen (Terpisah dari Biaya Jasa):'}</span>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {service.sparepartOptions.map((opt) => (
                                  <label
                                    key={opt.id}
                                    className={`p-2.5 rounded-xl border flex items-center justify-between text-[11px] cursor-pointer transition-colors ${
                                      selectedSpareparts[service.id] === opt.id
                                        ? 'bg-[#C47745]/20 border-[#C47745] font-semibold text-[#171717] dark:text-[#F4F0E8]'
                                        : 'bg-white dark:bg-[#1A1A1A] border-[#E2DACD] dark:border-[#2A2A2A] text-[#77736D] dark:text-[#9A968F]'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2">
                                      <input
                                        type="radio"
                                        name={`sparepart_${service.id}`}
                                        checked={selectedSpareparts[service.id] === opt.id}
                                        onChange={() =>
                                          setSelectedSpareparts((prev) => ({
                                            ...prev,
                                            [service.id]: opt.id,
                                          }))
                                        }
                                        className="text-[#C47745] focus:ring-[#C47745]"
                                      />
                                      <span>{isEn ? (opt.nameEn || opt.name) : opt.name}</span>
                                    </div>
                                    <span className="font-mono font-medium">
                                      {opt.maxPrice > 0
                                        ? `${formatRupiah(opt.minPrice)}`
                                        : 'Rp0'}
                                    </span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div className="text-[11px] text-[#77736D] dark:text-[#9A968F] bg-white/70 dark:bg-[#171717]/70 p-2.5 rounded-xl border border-[#E2DACD] dark:border-[#2A2A2A]">
                              <strong className="text-[#C47745]">{isEn ? 'Estimated Spare Part:' : 'Estimasi Sparepart:'}</strong> {sNote}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </motion.div>

          {/* Right Column: Sticky Quotation Breakdown with Entrance Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24 self-start"
          >
            <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1A1A1A] border border-[#E2DACD] dark:border-[#2A2A2A] shadow-warm-lg lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
              
              <div className="flex items-center justify-between pb-4 border-b border-[#E2DACD] dark:border-[#2A2A2A] mb-5">
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-[#C47745]" />
                  <h3 className="text-base font-bold text-[#171717] dark:text-[#F4F0E8]">
                    {isEn ? 'Live Quotation Summary' : 'Rincian Estimasi Biaya'}
                  </h3>
                </div>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#C47745]/10 text-[#C47745]">
                  {isEn
                    ? (deviceType === 'laptop' ? 'Laptop' : 'Desktop PC')
                    : (deviceType === 'laptop' ? 'Laptop' : 'PC Desktop')}
                </span>
              </div>

              {/* Itemized List */}
              <div className="space-y-3 mb-5 max-h-[260px] xl:max-h-[300px] overflow-y-auto pr-1">
                {calculation.selectedItems.map((item) => (
                  <div
                    key={item.service.id}
                    className="p-3.5 rounded-2xl bg-[#F4F0E8] dark:bg-[#222222] border border-[#E2DACD] dark:border-[#2A2A2A] text-xs"
                  >
                    <div className="font-bold text-[#171717] dark:text-[#F4F0E8] mb-1">
                      {isEn ? item.service.nameEn : item.service.name}
                    </div>

                    <div className="flex justify-between text-[#77736D] dark:text-[#9A968F] font-mono text-[11px]">
                      <span>{isEn ? 'Labor Cost:' : 'Biaya Jasa:'}</span>
                      <span className="font-semibold text-[#171717] dark:text-[#F4F0E8]">
                        {formatRupiah(item.laborMin)} – {formatRupiah(item.laborMax)}
                      </span>
                    </div>

                    {item.sparepartName && item.sparepartMax > 0 && (
                      <div className="flex justify-between text-[#77736D] dark:text-[#9A968F] font-mono text-[11px] mt-1 pt-1 border-t border-[#E2DACD]/50 dark:border-[#2A2A2A]/50">
                        <span>{item.sparepartName}:</span>
                        <span className="font-semibold text-[#C47745]">
                          {formatRupiah(item.sparepartMin)} – {formatRupiah(item.sparepartMax)}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Subtotal Separations */}
              <div className="space-y-2 pb-4 border-b border-[#E2DACD] dark:border-[#2A2A2A] text-xs font-mono">
                <div className="flex justify-between text-[#77736D] dark:text-[#9A968F]">
                  <span>{isEn ? 'Labor Cost Subtotal:' : 'Subtotal Biaya Jasa:'}</span>
                  <span className="font-semibold text-[#171717] dark:text-[#F4F0E8]">
                    {formatRupiah(calculation.laborMinTotal)} – {formatRupiah(calculation.laborMaxTotal)}
                  </span>
                </div>

                {calculation.sparepartMaxTotal > 0 && (
                  <div className="flex justify-between text-[#77736D] dark:text-[#9A968F]">
                    <span>{isEn ? 'Spare Parts Subtotal:' : 'Subtotal Sparepart:'}</span>
                    <span className="font-semibold text-[#C47745]">
                      {formatRupiah(calculation.sparepartMinTotal)} – {formatRupiah(calculation.sparepartMaxTotal)}
                    </span>
                  </div>
                )}
              </div>

              {/* Grand Total with Micro-Transition */}
              <div className="pt-4 pb-5">
                <div className="text-[11px] font-mono uppercase text-[#77736D] dark:text-[#9A968F] mb-1">
                  {isEn ? 'Estimated Total Cost (Min – Max)' : 'Total Estimasi Biaya (Min – Max)'}
                </div>
                <motion.div
                  key={`${calculation.totalMin}-${calculation.totalMax}`}
                  initial={{ opacity: 0.5, y: -2 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="text-2xl sm:text-3xl font-extrabold font-mono text-[#C47745] leading-tight"
                >
                  {formatRupiah(calculation.totalMin)} – {formatRupiah(calculation.totalMax)}
                </motion.div>
              </div>

              {/* Transparent Disclaimer Notice per specifications */}
              <div className="p-3.5 rounded-2xl bg-[#F4F0E8] dark:bg-[#222222] border border-[#E2DACD] dark:border-[#2A2A2A] mb-6 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#C47745] flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-[#77736D] dark:text-[#9A968F] leading-relaxed">
                  <strong>{isEn ? 'Transparency Notice:' : 'Catatan Transparansi:'}</strong>{' '}
                  {isEn
                    ? 'Prices shown are initial estimates. Final cost is confirmed following hands-on physical inspection and parts availability at our SkyNet Solusindo workshop.'
                    : 'Harga merupakan estimasi awal. Biaya akhir dapat berubah setelah pemeriksaan fisik perangkat dan konfirmasi ketersediaan komponen di workshop SkyNet Solusindo.'}
                </p>
              </div>

              {/* WhatsApp Action Button */}
              <a
                href={getWhatsAppQuotationLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-xs uppercase tracking-wider text-[#F4F0E8] bg-[#C47745] hover:bg-[#AF6434] shadow-warm-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isEn ? 'Consult on This Estimate via WhatsApp' : 'Konsultasikan Estimasi via WhatsApp'}</span>
              </a>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default PriceEstimatorSection;
