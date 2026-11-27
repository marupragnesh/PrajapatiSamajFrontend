import Navbar from '../../components/common/Navbar';

/**
 * ShippingPolicyPage — Shipping & Delivery Policy for PrajapatiSamaj Matrimonial (prajapatimarriage.online).
 */
const ShippingPolicyPage = () => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 flex flex-col">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-10 flex-1 w-full">
        <div className="bg-white dark:bg-card-dark rounded-2xl p-6 sm:p-10 shadow-md border border-border space-y-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Legal &amp; Compliance</span>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mt-1">Shipping &amp; Delivery Policy</h1>
            <p className="text-xs text-gray-400 mt-1">Last updated: November 2026</p>
          </div>

          <div className="prose dark:prose-invert text-sm text-gray-700 dark:text-gray-300 space-y-4 leading-relaxed border-t border-border pt-6">
            <p>
              All services and membership plans offered on{' '}
              <a href="https://prajapatimarriage.online" className="text-primary font-semibold hover:underline">
                prajapatimarriage.online
              </a>{' '}
              (<strong>PrajapatiSamaj</strong>) are 100% digital. We do not sell, courier, or ship any physical goods, so a traditional physical shipping policy does not apply.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Instant Digital Delivery</h2>
            <p>
              Upon successful payment confirmation via Razorpay, your selected membership tier (such as Level 1, Level 2, or Level 3) and associated platform benefits are activated <strong>immediately</strong> on your PrajapatiSamaj account. Downloadable marriage biodata PDFs are also generated and delivered digitally in your browser.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Activation Delays</h2>
            <p>
              In the rare event that a payment is completed but your membership status does not update within 15 minutes, please refresh your account or contact support with your Razorpay transaction ID.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Contact</h2>
            <p>
              Questions about digital membership delivery can be sent to{' '}
              <a href="mailto:pragneshmaru12112001@gmail.com" className="text-primary font-semibold hover:underline">
                pragneshmaru12112001@gmail.com
              </a>.
            </p>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-gray-400 border-t border-border">
        &copy; 2026 PrajapatiSamaj (prajapatimarriage.online). All rights reserved.
      </footer>
    </div>
  );
};

export default ShippingPolicyPage;
