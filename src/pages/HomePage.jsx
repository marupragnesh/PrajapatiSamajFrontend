import { Link } from 'react-router-dom';
import {
  UserPlus,
  FileText,
  HeartHandshake,
  ShieldCheck,
  Camera,
  Sparkles,
  Users,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Reveal from '../components/common/Reveal';
import Seo from '../seo/Seo';
import { buildOrganizationSchema, buildWebSiteSchema } from '../seo/schemas';
import { FAQ_ITEMS } from '../data/faqData';
import { useLanguage } from '../context/LanguageContext';

const STEP_ICONS = [UserPlus, FileText, HeartHandshake];
const FEATURE_ICONS = [Sparkles, Camera, HeartHandshake, FileText, ShieldCheck, Users];

/**
 * Public landing page rendered at "/" for logged-out visitors and search crawlers.
 * Features gentle scroll-reveal gliding and interactive hover micro-states.
 */
const HomePage = () => {
  const { g } = useLanguage();
  const shortFaqs = FAQ_ITEMS.slice(0, 4);

  return (
    <div className="min-h-screen bg-background text-ink flex flex-col transition-colors duration-200">
      <Seo
        title="Prajapati Samaj Matrimony — Trusted Matrimonial Platform | PrajapatiSamaj"
        description="Trusted matrimonial platform for Prajapati Samaj families in Gujarat and India. Create a free profile, connect safely, and generate traditional A4 marriage biodata PDFs."
        path="/"
        jsonLd={[buildOrganizationSchema(), buildWebSiteSchema()]}
      />

      <Navbar />

      <main className="flex-1 overflow-hidden">
        {/* Hero Section with subtle warm ambient aura */}
        <section className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-16 text-center space-y-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-gradient-to-tr from-primary/15 via-accent/15 to-transparent blur-3xl opacity-80"
          />

          <div className="relative space-y-6 animate-glide-in">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>{g.home.badge}</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight text-ink leading-tight">
              {g.home.h1}
            </h1>

            <p className="text-base sm:text-lg text-ink-muted max-w-2xl mx-auto leading-relaxed">
              {g.home.subtitle}
            </p>

            <p className="text-sm sm:text-base font-medium text-accent" lang="gu">
              {g.home.gujLine}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                to="/register"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary hover:bg-primary-light text-white font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>{g.home.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl border border-border bg-card hover:bg-surface text-ink font-semibold text-sm hover:border-primary/60 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
              >
                {g.home.ctaSecondary}
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          <Reveal>
            <div className="text-center mb-8 space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-ink">
                {g.home.howTitle}
              </h2>
              <p className="text-sm text-ink-muted">
                {g.home.howSubtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {g.home.steps.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || UserPlus;
              return (
                <Reveal key={idx} delay={idx * 90}>
                  <Link
                    to="/register"
                    className="group block h-full bg-card rounded-2xl p-6 border border-border shadow-sm hover-glide space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-ink-muted group-hover:text-primary transition-colors">
                        {g.home.stepWord} 0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-ink group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {item.description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pt-1">
                      <span>{g.home.ctaPrimary}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Features */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          <Reveal>
            <div className="text-center mb-8 space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-ink">
                {g.home.featuresTitle}
              </h2>
              <p className="text-sm text-ink-muted">
                {g.home.featuresSubtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {g.home.features.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx] || Sparkles;
              return (
                <Reveal key={idx} delay={(idx % 3) * 80}>
                  <article className="group h-full bg-card rounded-2xl p-6 border border-border shadow-sm hover-glide space-y-2.5">
                    <div className="w-11 h-11 rounded-xl bg-accent/15 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-ink group-hover:text-primary transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {feat.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Who It Is For */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          <Reveal>
            <div className="bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-sm hover:border-primary/40 transition-colors duration-300 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">
                {g.home.whoTitle}
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {g.home.whoBody}
              </p>
            </div>
          </Reveal>
        </section>

        {/* Short FAQ */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h2 className="text-2xl font-bold text-ink flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                <span>{g.home.faqHeading}</span>
              </h2>
              <Link
                to="/faq"
                className="text-sm font-semibold text-primary dark:text-accent hover:underline transition-colors"
              >
                {g.home.faqAllLink}
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {shortFaqs.map((item, idx) => (
              <Reveal key={item.question} delay={idx * 70}>
                <Link
                  to="/faq"
                  className="group block h-full bg-card rounded-2xl p-5 border border-border hover-glide space-y-2"
                >
                  <h3 className="text-sm font-bold text-ink group-hover:text-primary transition-colors">
                    {item.question}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.answer}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-14">
          <Reveal>
            <div className="rounded-3xl p-8 bg-gradient-to-r from-primary/15 via-surface to-accent/15 border border-primary/25 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow duration-300">
              <h2 className="text-2xl font-bold text-ink">
                {g.home.ctaBottomTitle}
              </h2>
              <p className="text-sm text-ink-muted max-w-xl mx-auto">
                {g.home.ctaBottomBody}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
                <Link
                  to="/register"
                  className="group inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-primary hover:bg-primary-light text-white font-bold text-sm shadow hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>{g.home.ctaBottomBtn}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="text-sm font-semibold text-ink hover:text-primary transition-colors"
                >
                  {g.home.contactSupport}
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
