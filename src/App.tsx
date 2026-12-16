import React, { useState, useEffect } from 'react';
import { motion, MotionConfig, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { translations, type Lang } from './translations';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Check,
  MapPin,
  Phone,
  Mail,
  Send,
  Sprout,
  Cpu,
  Tractor,
  User,
  Users,
  Building2,
  Droplets,
  Microscope,
  Store,
  IdCard,
  Info,
  Radio,
  Brain,
  FlaskConical,
  ShieldCheck,
  Network,
  Menu,
  X,
  Globe,
} from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
    },
  },
  viewport: { once: true, amount: 0.15 },
};

const staggerItem = {
  initial: { opacity: 0, y: 18 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const duration = 1100;
    const stepTime = 20;
    const steps = duration / stepTime;
    const inc = to / steps;
    const timer = setInterval(() => {
      start += inc;
      if (start >= to) {
        setVal(to);
        clearInterval(timer);
      } else {
        setVal(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [started, to]);

  return (
    <motion.span
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true }}
    >
      {val}
      {suffix}
    </motion.span>
  );
}

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const t = translations[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
  const [formData, setFormData] = useState({
    name: '',
    category: 'Institutional / NBFC / Buyer Partner',
    phone: '',
    district: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectInquiryCategory = (category: string) => {
    setFormData((prev) => ({ ...prev, category }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: '',
      category: formData.category,
      phone: '',
      district: '',
      message: '',
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative min-h-screen bg-[#F5F9F3] bg-[radial-gradient(#dce8dc_1px,transparent_1px)] [background-size:24px_24px] text-[#111E24]">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#1B5E32] via-[#2E7D32] to-[#D97706]"
      />
      {/* Subtle organic ambient glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#1B5E32]/[0.06] blur-3xl" />
        <div className="absolute top-[40%] -left-40 h-[440px] w-[440px] rounded-full bg-[#D97706]/[0.05] blur-3xl" />
      </div>
      {/* Top Navbar */}
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 border-b border-[#E5EAE3] bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
          <a href="#" className="flex shrink-0 items-center gap-3">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white">
              <img
                src="/images/zemli-logo.jpg"
                alt="Zemli Agri Tech Logo"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-tight text-[#1B5E32]">
                ZEMLI AGRI TECH
              </div>
              <div className="text-[11px] font-medium text-[#52646E]">
                {t.brandSub}
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 whitespace-nowrap text-sm font-medium text-[#2A3B44] lg:flex">
            <a href="#three-layer" className="transition hover:text-[#1B5E32]">
              {t.nav.threeLayer}
            </a>
            <a href="#farmer-models" className="transition hover:text-[#1B5E32]">
              {t.nav.farmerModels}
            </a>
            <a href="#project-dharitri" className="transition hover:text-[#1B5E32]">
              {t.nav.projectDharitri}
            </a>
            <a href="#seed-to-market" className="transition hover:text-[#1B5E32]">
              {t.nav.seedToMarket}
            </a>
            <a href="#contact" className="transition hover:text-[#1B5E32]">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D4DDD6] bg-white px-3 py-2 text-xs font-semibold text-[#1B5E32] transition hover:bg-[#F4F9F5]"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5" />
              {lang === 'en' ? 'EN / తె' : 'తె / EN'}
            </button>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#D97706] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B45309] sm:inline-flex"
            >
              {t.nav.cta}
            </motion.a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-lg border border-[#E5EAE3] p-2 text-[#111E24] lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#E5EAE3] bg-white md:hidden"
            >
              <div className="flex flex-col space-y-3 px-6 py-4 text-sm font-medium text-[#2A3B44]">
                <a href="#three-layer" onClick={() => setMobileMenuOpen(false)}>{t.nav.threeLayer}</a>
                <a href="#farmer-models" onClick={() => setMobileMenuOpen(false)}>{t.nav.farmerModels}</a>
                <a href="#project-dharitri" onClick={() => setMobileMenuOpen(false)}>{t.nav.projectDharitri}</a>
                <a href="#seed-to-market" onClick={() => setMobileMenuOpen(false)}>{t.nav.seedToMarket}</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="font-semibold text-[#D97706]">{t.nav.cta}</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-14 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF4EC] px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#1B5E32] uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#1B5E32]" />
              {t.hero.badge}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#111E24] sm:text-5xl">
              {t.hero.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5E68]">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="#three-layer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D97706] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B45309]"
              >
                {t.hero.exploreBtn}
                <ArrowRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="#project-dharitri"
                className="inline-flex items-center rounded-lg border border-[#D4DDD6] bg-white px-5 py-3 text-sm font-semibold text-[#1B5E32] transition hover:border-[#1B5E32]/40 hover:bg-[#F4F9F5]"
              >
                {t.hero.dharitriBtn}
              </motion.a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#E5EAE3] pt-7">
              <div>
                <div className="text-2xl font-extrabold text-[#1B5E32]">50</div>
                <div className="mt-1 text-xs text-[#52646E]">
                  {t.hero.stat1Label}
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#1B5E32]">100+</div>
                <div className="mt-1 text-xs text-[#52646E]">
                  {t.hero.stat2Label}
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#1B5E32]">TE / EN</div>
                <div className="mt-1 text-xs text-[#52646E]">
                  {t.hero.stat3Label}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative lg:col-span-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-[390px] w-full overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-sm"
            >
              <img
                src="/images/hero-farmers.jpg"
                alt="Women smallholder farmers tending green crops with drip irrigation in Andhra Pradesh"
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Overlapping Connected Seed-to-Market Workflow Card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 mx-4 -mt-32 rounded-2xl border border-[#E5EAE3] bg-white p-5 shadow-lg sm:mx-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#111E24]">
                  <Network className="h-4 w-4 text-[#1B5E32]" />
                  <span>{t.hero.ecoTitle}</span>
                </div>
                <span className="rounded-full bg-[#EAF4EC] px-3 py-1 text-[11px] font-semibold text-[#1B5E32]">
                  {t.hero.ecoBadge}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {t.hero.ecoSteps.map((s, idx) => (
                  <div
                    key={s.tag}
                    className={`rounded-xl p-3 ${idx === 3 ? 'bg-[#FDF1E8]' : 'bg-[#F3F7F2]'}`}
                  >
                    <div
                      className={`text-[10px] font-bold tracking-wider uppercase ${
                        idx === 2
                          ? 'text-[#9A5B13]'
                          : idx === 3
                            ? 'text-[#7C3F12]'
                            : 'text-[#1B5E32]'
                      }`}
                    >
                      {s.tag}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#1E2E36]">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Impact & Metrics Bar (Kheyti-inspired) */}
      <section className="bg-[#1B5E32] py-10 text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
          <motion.div
            {...fadeUp}
            className="border-l-2 border-[#D97706] pl-4"
          >
            <div className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              <CountUp to={50} suffix="+" />
            </div>
            <div className="mt-1 text-xs font-medium text-white/80">
              Women Farmers (Launch Cohort)
            </div>
          </motion.div>
          <motion.div
            {...fadeUp}
            className="border-l-2 border-[#D97706] pl-4"
          >
            <div className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              <CountUp to={100} suffix="+" />
            </div>
            <div className="mt-1 text-xs font-medium text-white/80">
              Scale Target Across Mandals
            </div>
          </motion.div>
          <motion.div
            {...fadeUp}
            className="border-l-2 border-[#D97706] pl-4"
          >
            <div className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              3-Layer
            </div>
            <div className="mt-1 text-xs font-medium text-white/80">
              Integrated Operating Stack
            </div>
          </motion.div>
          <motion.div
            {...fadeUp}
            className="border-l-2 border-[#D97706] pl-4"
          >
            <div className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              TE / EN
            </div>
            <div className="mt-1 text-xs font-medium text-white/80">
              Bilingual Field Support
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Dharitri Section */}
      <section id="project-dharitri" className="mx-auto max-w-6xl px-6 py-12">
        <motion.div
          {...fadeUp}
          className="rounded-2xl border border-[#E5EAE3] bg-[#F7FAF5] p-6 sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4EC] px-3 py-1 text-[11px] font-bold tracking-wider text-[#1B5E32] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  {t.dharitri.badge}
                </span>
                <span className="rounded-full bg-[#FDF1E8] px-3 py-1 text-xs font-semibold text-[#8A4614]">
                  {t.dharitri.bilingual}
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#111E24]">
                {t.dharitri.titleLine1}<br />
                {t.dharitri.titleLine2}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#4B5E68]">
                {t.dharitri.descBefore}{' '}
                <strong className="font-semibold text-[#111E24]">
                  {t.dharitri.descBold1}
                </strong>
                {t.dharitri.descMid}{' '}
                <strong className="font-semibold text-[#111E24]">50</strong>{' '}
                {t.dharitri.descMid2}{' '}
                <strong className="font-semibold text-[#111E24]">100+</strong>{' '}
                {t.dharitri.descAfter}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E5EAE3] bg-white p-3.5">
                  <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    {t.dharitri.locLabel}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#111E24]">
                    {t.dharitri.locVal}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E5EAE3] bg-white p-3.5">
                  <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    {t.dharitri.cohortLabel}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#1B5E32]">
                    {t.dharitri.cohortVal}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E5EAE3] bg-white p-3.5">
                  <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    {t.dharitri.scaleLabel}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#111E24]">
                    {t.dharitri.scaleVal}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-[260px] w-full overflow-hidden rounded-2xl border border-[#E5EAE3] bg-[#FBFDF9]">
                <img
                  src="/images/project-dharitri.jpg"
                  alt="Women farmers inspecting chili crops inside a shade-net structure"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3 Feature Cards below Project Dharitri */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-6 grid gap-6 md:grid-cols-3"
        >
          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col justify-between rounded-2xl border border-[#E5EAE3] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#1B5E32]">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-base font-bold text-[#111E24]">
                {t.dharitri.cards[0].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52646E]">
                {t.dharitri.cards[0].desc}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#F0F4EF] pt-4 text-xs">
              <span className="font-medium text-[#64748B]">{t.dharitri.cards[0].footerLeft}</span>
              <span className="rounded-full bg-[#EAF4EC] px-2.5 py-0.5 font-semibold text-[#1B5E32]">
                {t.dharitri.cards[0].footerRight}
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col justify-between rounded-2xl border border-[#E5EAE3] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF1E8] text-[#9A5B13]">
                <Brain className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-base font-bold text-[#111E24]">
                {t.dharitri.cards[1].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52646E]">
                {t.dharitri.cards[1].desc}
              </p>
            </div>
            <div className="mt-6 border-t border-[#F0F4EF] pt-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF1E8] px-3 py-1 text-xs font-semibold text-[#8A4614]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {t.dharitri.cards[1].badge}
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col justify-between rounded-2xl border border-[#E5EAE3] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF7E6] text-[#A16207]">
                <Radio className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-base font-bold text-[#111E24]">
                {t.dharitri.cards[2].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52646E]">
                {t.dharitri.cards[2].desc}
              </p>
            </div>
            <div className="mt-6 border-t border-[#F0F4EF] pt-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F2] px-3 py-1 text-xs font-semibold text-[#475569]">
                <FlaskConical className="h-3.5 w-3.5" />
                {t.dharitri.cards[2].badge}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* The Three-Layer Zemli Model */}
      <section id="three-layer" className="mx-auto max-w-6xl px-6 py-16">
        <motion.div {...fadeUp} className="max-w-2xl">
          <div className="text-[11px] font-bold tracking-wider text-[#1B5E32] uppercase">
            {t.threeLayer.eyebrow}
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111E24]">
            {t.threeLayer.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5E68]">
            {t.threeLayer.subtitle}
          </p>
        </motion.div>

        <div className="relative mt-10 flex flex-col gap-6 md:pl-12">
          {/* Vertical Stack Connector Line */}
          <div className="pointer-events-none absolute bottom-10 left-4 top-10 hidden w-0.5 bg-gradient-to-b from-[#1B5E32] via-[#1B5E32]/40 to-[#D97706] md:block" />

          {/* Layer 1 */}
          <motion.div
            {...fadeUp}
            whileHover={{ y: -4 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-sm transition-all hover:border-[#1B5E32]/40 hover:shadow-lg md:flex-row"
          >
            <div className="absolute -left-12 top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#1B5E32] bg-white text-xs font-extrabold text-[#1B5E32] shadow-xs md:flex">
              01
            </div>
            <div className="relative h-56 w-full shrink-0 overflow-hidden border-b border-[#F0F4EF] bg-[#FAFBF9] md:h-auto md:w-[340px] md:border-b-0 md:border-r">
              <img
                src="/images/layer-infrastructure.jpg"
                alt="Modular shade-net greenhouse with drip irrigation"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#1B5E32] backdrop-blur-xs">
                01 / 03
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#EAF4EC] px-3 py-1 text-[10px] font-bold tracking-wider text-[#1B5E32] uppercase">
                  {t.threeLayer.layers[0].tag}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#1B5E32]">
                  <Tractor className="h-4 w-4" />
                </div>
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-[#111E24]">
                {t.threeLayer.layers[0].title}
              </h3>
              <ul className="mt-5 grid gap-3 text-sm text-[#4B5E68] sm:grid-cols-2">
                {t.threeLayer.layers[0].bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 rounded-xl border border-[#EDF2EC] bg-[#F7FAF5] p-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                    <span className="text-xs leading-relaxed font-medium text-[#2A3B44]">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Layer 2 */}
          <motion.div
            {...fadeUp}
            whileHover={{ y: -4 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-sm transition-all hover:border-[#1B5E32]/40 hover:shadow-lg md:flex-row-reverse"
          >
            <div className="absolute -left-12 top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#1B5E32] bg-white text-xs font-extrabold text-[#1B5E32] shadow-xs md:flex">
              02
            </div>
            <div className="relative h-56 w-full shrink-0 overflow-hidden border-b border-[#F0F4EF] bg-[#FAFBF9] md:h-auto md:w-[340px] md:border-b-0 md:border-l">
              <img
                src="/images/layer-smart-tech.jpg"
                alt="IoT soil moisture sensor and digital crop monitoring"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#1B5E32] backdrop-blur-xs">
                02 / 03
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#EAF4EC] px-3 py-1 text-[10px] font-bold tracking-wider text-[#1B5E32] uppercase">
                  {t.threeLayer.layers[1].tag}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#1B5E32]">
                  <Cpu className="h-4 w-4" />
                </div>
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-[#111E24]">
                {t.threeLayer.layers[1].title}
              </h3>
              <ul className="mt-5 grid gap-3 text-sm text-[#4B5E68] sm:grid-cols-2">
                {t.threeLayer.layers[1].bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 rounded-xl border border-[#EDF2EC] bg-[#F7FAF5] p-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                    <span className="text-xs leading-relaxed font-medium text-[#2A3B44]">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Layer 3 */}
          <motion.div
            {...fadeUp}
            whileHover={{ y: -4 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5EAE3] bg-white shadow-sm transition-all hover:border-[#1B5E32]/40 hover:shadow-lg md:flex-row"
          >
            <div className="absolute -left-12 top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#D97706] bg-white text-xs font-extrabold text-[#D97706] shadow-xs md:flex">
              03
            </div>
            <div className="relative h-56 w-full shrink-0 overflow-hidden border-b border-[#F0F4EF] bg-[#FAFBF9] md:h-auto md:w-[340px] md:border-b-0 md:border-r">
              <img
                src="/images/layer-inputs.jpg"
                alt="Quality nursery saplings, seedlings, and bio-inputs"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#1B5E32] backdrop-blur-xs">
                03 / 03
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#EAF4EC] px-3 py-1 text-[10px] font-bold tracking-wider text-[#1B5E32] uppercase">
                  {t.threeLayer.layers[2].tag}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4EC] text-[#1B5E32]">
                  <Sprout className="h-4 w-4" />
                </div>
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-[#111E24]">
                {t.threeLayer.layers[2].title}
              </h3>
              <ul className="mt-5 grid gap-3 text-sm text-[#4B5E68] sm:grid-cols-2">
                {t.threeLayer.layers[2].bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 rounded-xl border border-[#EDF2EC] bg-[#F7FAF5] p-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                    <span className="text-xs leading-relaxed font-medium text-[#2A3B44]">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Three Farmer Business Models */}
      <section id="farmer-models" className="mx-auto max-w-6xl px-6 py-16">
        <motion.div {...fadeUp} className="max-w-2xl">
          <div className="text-[11px] font-bold tracking-wider text-[#1B5E32] uppercase">
            {t.farmerModels.eyebrow}
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111E24]">
            {t.farmerModels.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5E68]">
            {t.farmerModels.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid gap-6 md:grid-cols-3"
        >
          {/* Model 01 */}
          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col justify-between rounded-2xl border border-[#E5EAE3] bg-[#F7FAF5] p-6 transition-shadow hover:shadow-md"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    MODEL 01
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-[#111E24]">
                    Individual Farmers
                  </h3>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5EAE3] bg-white text-[#1B5E32]">
                  <User className="h-4 w-4" />
                </div>
              </div>

              <ul className="mt-5 space-y-3 text-sm text-[#4B5E68]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>Individual farmer &amp; plot registration</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>Own investment or eligible loan &amp; subsidy tracking</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>
                    Infrastructure, quality inputs, AI + IoT &amp; agronomist
                    support
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>Direct harvest grading &amp; buyback linkage</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => selectInquiryCategory('Individual Farmer')}
              className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E5EAE3] pt-4 text-left text-xs font-bold text-[#1B5E32] hover:underline"
            >
              Register as Individual Farmer <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>

          {/* Model 02 */}
          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col justify-between rounded-2xl border-2 border-[#1B5E32] bg-white p-6 shadow-md transition-shadow hover:shadow-lg"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-[#1B5E32] uppercase">
                    MODEL 02 • LAUNCH FOCUS
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-[#111E24]">
                    SHG / SERP Farmers
                  </h3>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF4EC] text-[#1B5E32]">
                  <Users className="h-4 w-4" />
                </div>
              </div>

              <ul className="mt-5 space-y-3 text-sm text-[#4B5E68]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>SHG &amp; individual member registration</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>SERP mapping with contribution &amp; subsidy tracking</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>NBFC / Samunnathi loan tracking</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>Group or individual harvest &amp; transparent buyback</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => selectInquiryCategory('SHG / SERP Group')}
              className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E5EAE3] pt-4 text-left text-xs font-bold text-[#1B5E32] hover:underline"
            >
              Connect SHG / SERP Group <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>

          {/* Model 03 */}
          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col justify-between rounded-2xl border border-[#E5EAE3] bg-[#F7FAF5] p-6 transition-shadow hover:shadow-md"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    MODEL 03
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-[#111E24]">
                    FPO Farmers
                  </h3>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5EAE3] bg-white text-[#1B5E32]">
                  <Building2 className="h-4 w-4" />
                </div>
              </div>

              <ul className="mt-5 space-y-3 text-sm text-[#4B5E68]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>FPO &amp; member farmer mapping</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>Bulk input orders &amp; institutional infrastructure</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>Institutional finance &amp; credit tracking</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                  <span>Aggregated production &amp; bulk buyer/market linkage</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => selectInquiryCategory('FPO Partner')}
              className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E5EAE3] pt-4 text-left text-xs font-bold text-[#1B5E32] hover:underline"
            >
              Partner as an FPO <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* The Seed-to-Market Journey */}
      <section id="seed-to-market" className="mx-auto max-w-6xl px-6 py-16">
        <motion.div {...fadeUp} className="max-w-2xl">
          <div className="text-[11px] font-bold tracking-wider text-[#1B5E32] uppercase">
            {t.journey.eyebrow}
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111E24]">
            {t.journey.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5E68]">
            {t.journey.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-[#E5EAE3] bg-white p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#EAF4EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B5E32]">
                Step 01
              </span>
              <IdCard className="h-4 w-4 text-[#1B5E32]" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#111E24]">
              Registration &amp; Farm/Crop ID
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#52646E]">
              Individual, SHG/SERP, or FPO onboarding with GPS parcel tagging and
              bilingual profile setup.
            </p>
          </motion.div>

          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-[#E5EAE3] bg-white p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#EAF4EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B5E32]">
                Step 02
              </span>
              <Droplets className="h-4 w-4 text-[#1B5E32]" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#111E24]">
              Infrastructure &amp; Inputs
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#52646E]">
              Shade-net structures, drip irrigation, quality seeds, bio
              fertilizers, and tracked input distribution.
            </p>
          </motion.div>

          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-[#E5EAE3] bg-white p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#EAF4EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B5E32]">
                Step 03
              </span>
              <Microscope className="h-4 w-4 text-[#1B5E32]" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#111E24]">
              AI, IoT &amp; Agronomist Care
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#52646E]">
              Soil IoT telemetry (in testing), AI disease advisory, and mandatory
              agronomist verification in the field.
            </p>
          </motion.div>

          <motion.div
            variants={staggerItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-[#E5EAE3] bg-white p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#FDF1E8] px-2.5 py-0.5 text-[11px] font-semibold text-[#9A5B13]">
                Step 04
              </span>
              <Store className="h-4 w-4 text-[#9A5B13]" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#111E24]">
              Harvest, Buyback &amp; Farmer Payment
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#52646E]">
              Batch aggregation, transparent quality grading, market linkage, and
              timely farmer settlement.
            </p>
          </motion.div>
        </motion.div>

        {/* Market & Buyer Channels Banner */}
        <motion.div
          {...fadeUp}
          className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5EAE3] bg-white p-6 md:flex-row md:items-center"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF1E8] text-[#9A5B13]">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#111E24]">
                Market &amp; Buyer Channels
              </h4>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-[#52646E]">
                <strong className="font-semibold text-[#111E24]">
                  Prospective / Target Buyer Channels:
                </strong>{' '}
                Zemli Agri Tech is structuring produce aggregation and grading
                standards to supply institutional and B2B buyers such as{' '}
                <strong className="font-semibold text-[#111E24]">
                  NinjaCart, BigBasket, Reliance, World Mart, and regional local
                  markets.
                </strong>{' '}
                These represent target market channels and are distinct from
                confirmed commercial partnerships.
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full bg-[#F1F5F2] px-3.5 py-1.5 text-[11px] font-semibold text-[#475569]">
            Target Channels (Not Confirmed Partnerships)
          </span>
        </motion.div>
      </section>

      {/* Farmer Stories / Voices from the Field */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <motion.div {...fadeUp} className="max-w-2xl">
          <div className="text-[11px] font-bold tracking-wider text-[#1B5E32] uppercase">
            VOICES FROM THE FIELD
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111E24]">
            Empowering Women Smallholder Farmers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5E68]">
            Designed with SHG and smallholder farmers in Andhra Pradesh to
            reduce climate risk, improve crop quality, and ensure reliable
            market access.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-[#E5EAE3] bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
          >
            <p className="text-sm leading-relaxed text-[#2A3B44]">
              &ldquo;With shade-net protection, drip irrigation, and timely
              agronomist advice in Telugu, we can plan our vegetable cycles with
              confidence instead of worrying about unpredictable weather.&rdquo;
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-[#F0F4EF] pt-4">
              <div>
                <div className="text-sm font-bold text-[#111E24]">
                  Padma Kumari
                </div>
                <div className="text-xs text-[#52646E]">
                  Women SHG Member • Eluru District, AP
                </div>
              </div>
              <span className="rounded-full bg-[#EAF4EC] px-3 py-1 text-[11px] font-semibold text-[#1B5E32]">
                Project Dharitri
              </span>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-[#E5EAE3] bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
          >
            <p className="text-sm leading-relaxed text-[#2A3B44]">
              &ldquo;Having quality seeds, bio-inputs, and a clear buyback
              pathway in one place saves us from middlemen and helps our entire
              group earn fairer returns.&rdquo;
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-[#F0F4EF] pt-4">
              <div>
                <div className="text-sm font-bold text-[#111E24]">
                  Lakshmi Devi
                </div>
                <div className="text-xs text-[#52646E]">
                  Smallholder Farmer • Agiripalli Mandal, AP
                </div>
              </div>
              <span className="rounded-full bg-[#FDF1E8] px-3 py-1 text-[11px] font-semibold text-[#9A5B13]">
                SHG / SERP Focus
              </span>
            </div>
          </motion.div>
        </div>

        {/* Ecosystem & Partner Alignment Strip */}
        <motion.div
          {...fadeUp}
          className="mt-10 rounded-2xl border border-[#E5EAE3] bg-[#F7FAF5] p-6 text-center"
        >
          <div className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
            ECOSYSTEM ALIGNMENT &amp; STAKEHOLDER NETWORK
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            <span className="rounded-lg border border-[#E5EAE3] bg-white px-4 py-2 text-xs font-bold text-[#1B5E32]">
              SERP / Women SHGs
            </span>
            <span className="rounded-lg border border-[#E5EAE3] bg-white px-4 py-2 text-xs font-bold text-[#1B5E32]">
              FPO Collectives
            </span>
            <span className="rounded-lg border border-[#E5EAE3] bg-white px-4 py-2 text-xs font-bold text-[#1B5E32]">
              NBFC &amp; Agri-Finance
            </span>
            <span className="rounded-lg border border-[#E5EAE3] bg-white px-4 py-2 text-xs font-bold text-[#1B5E32]">
              Institutional B2B Buyers
            </span>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Info */}
          <motion.div {...fadeUp} className="lg:col-span-5">
            <div className="text-[11px] font-bold tracking-wider text-[#1B5E32] uppercase">
              CONNECT WITH ZEMLI
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111E24]">
              Partner, Farmer &amp; Stakeholder Inquiry
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5E68]">
              Whether you represent an SHG or FPO in Andhra Pradesh, an NBFC or
              institutional partner, an agricultural input supplier, or a produce
              buyer, reach out to our team in Gannavaram.
            </p>

            <div className="mt-8 space-y-5 rounded-2xl border border-[#E5EAE3] bg-[#F7FAF5] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    REGISTERED OFFICE
                  </div>
                  <div className="mt-1 text-sm text-[#111E24]">
                    Door No. 1-21/1-1, Gannavaram, Krishna – 521101, Andhra
                    Pradesh, India
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    PHONE
                  </div>
                  <div className="mt-1 text-sm text-[#111E24]">+91 8328598579</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E32]" />
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
                    EMAIL
                  </div>
                  <div className="mt-1 text-sm text-[#111E24]">
                    zemliagritech@gmail.com
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            {...fadeUp}
            className="rounded-2xl border border-[#E5EAE3] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#111E24]">
                    Full Name / Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Padma Kumari / Women SHG"
                    className="mt-1.5 w-full rounded-lg border border-[#D4DDD6] bg-white px-3.5 py-2.5 text-sm text-[#111E24] placeholder-[#94A3B8] focus:border-[#1B5E32] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111E24]">
                    Inquiry Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D4DDD6] bg-white px-3.5 py-2.5 text-sm text-[#111E24] focus:border-[#1B5E32] focus:outline-none"
                  >
                    <option>Institutional / NBFC / Buyer Partner</option>
                    <option>Individual Farmer</option>
                    <option>SHG / SERP Group</option>
                    <option>FPO Partner</option>
                    <option>Agricultural Input Supplier</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#111E24]">
                    Phone Number
                  </label>
                  <div className="relative mt-1.5">
                    <Phone className="absolute left-3.5 top-3 h-4 w-4 text-[#94A3B8]" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      className="w-full rounded-lg border border-[#D4DDD6] bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#111E24] placeholder-[#94A3B8] focus:border-[#1B5E32] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111E24]">
                    District / Mandal (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) =>
                      setFormData({ ...formData, district: e.target.value })
                    }
                    placeholder="e.g. Agiripalli Mandal, Eluru"
                    className="mt-1.5 w-full rounded-lg border border-[#D4DDD6] bg-white px-3.5 py-2.5 text-sm text-[#111E24] placeholder-[#94A3B8] focus:border-[#1B5E32] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111E24]">
                  Message / Partnership Scope
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Share your farm acreage, farmer group size, or partnership interest..."
                  className="mt-1.5 w-full rounded-lg border border-[#D4DDD6] bg-white px-3.5 py-2.5 text-sm text-[#111E24] placeholder-[#94A3B8] focus:border-[#1B5E32] focus:outline-none"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                <span className="text-xs text-[#64748B]">
                  Bilingual support available in Telugu &amp; English.
                </span>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B5E32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#154A27]"
                >
                  {submitted ? 'Inquiry Sent!' : 'Send Partnership Inquiry'}
                  <Send className="h-4 w-4" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1B5E32] text-white">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-center">
            <div>
              <div className="text-base font-bold">
                Zemli Agri Tech Private Limited
              </div>
              <div className="mt-1 text-xs text-white/80">
                Door No. 1-21/1-1, Gannavaram, Krishna – 521101, Andhra Pradesh,
                India
              </div>
            </div>
            <div className="flex flex-wrap gap-6 text-xs text-white/90">
              <span>Phone: +91 8328598579</span>
              <span>Email: zemliagritech@gmail.com</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-end gap-3 text-[11px] text-white/75 sm:flex-row sm:items-center">
            <span>
              © 2026 Zemli Agri Tech Private Limited. Seed-to-Market End-to-End
              Partner for Smallholder Farmers.
            </span>
          </div>
        </div>
      </footer>
      {/* Back to Top Button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#1B5E32] text-white shadow-lg transition hover:bg-[#154A27]"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}

export default App;
