import { Link } from 'react-router-dom';
import { HelpCircle, ArrowRight } from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Seo from '../seo/Seo';
import { buildFaqSchema } from '../seo/schemas';
import { FAQ_ITEMS } from '../data/faqData';
import { useLanguage } from '../context/LanguageContext';

/**
 * Public FAQ page at "/faq" with matching FAQPage JSON-LD structured data.
 */
const FaqPage = () => {
  const { g } = useLanguage();

  return (
    <div className="min-h-screen bg-background text-ink flex flex-col transition-colors duration-200">
      <Seo
        title="Frequently Asked Questions — Prajapati Samaj Matrimony | PrajapatiSamaj"
        description="Answers to common questions about creating a free Prajapati Samaj matrimonial profile, photo privacy, contact masking, and A4 marriage biodata PDFs."
        path="/faq"
        jsonLd={buildFaqSchema(FAQ_ITEMS)}
      />

      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 flex-1 space-y-8 w-full">
        <header className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Help &amp; Answers</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-ink">
            {g.faqPage.title}
          </h1>
          <p className="text-sm text-ink-muted max-w-xl mx-auto">
            {g.faqPage.subtitle}
          </p>
        </header>

        <section className="space-y-4">
          {FAQ_ITEMS.map((item) => (
            <article
              key={item.question}
              className="bg-card rounded-2xl p-6 border border-border shadow-sm space-y-2"
            >
              <h2 className="text-base sm:text-lg font-bold text-ink">
                {item.question}
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                {item.answer}
              </p>
            </article>
          ))}
        </section>

        <section className="bg-card rounded-2xl p-6 border border-border flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="text-base font-bold text-ink">
              {g.faqPage.ctaTitle}
            </h2>
            <p className="text-sm text-ink-muted">
              {g.faqPage.ctaSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-4 py-2.5 rounded-xl border border-border bg-surface/50 text-sm font-semibold text-ink hover:border-primary/50 transition"
            >
              {g.faqPage.contactBtn}
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white text-sm font-bold transition"
            >
              <span>{g.faqPage.registerBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FaqPage;
