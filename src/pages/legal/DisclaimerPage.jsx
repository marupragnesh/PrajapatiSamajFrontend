import Navbar from '../../components/common/Navbar';

/**
 * DisclaimerPage — Legal Disclaimer for PrajapatiSamaj Matrimonial (prajapatimarriage.online).
 */
const DisclaimerPage = () => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 flex flex-col">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-10 flex-1 w-full">
        <div className="bg-white dark:bg-card-dark rounded-2xl p-6 sm:p-10 shadow-md border border-border space-y-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Legal &amp; Compliance</span>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mt-1">Disclaimer</h1>
            <p className="text-xs text-gray-400 mt-1">Last updated: November 2026</p>
          </div>

          <div className="prose dark:prose-invert text-sm text-gray-700 dark:text-gray-300 space-y-4 leading-relaxed border-t border-border pt-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Matrimonial Platform Role</h2>
            <p>
              <strong>PrajapatiSamaj</strong> (<a href="https://prajapatimarriage.online" className="text-primary font-semibold hover:underline">prajapatimarriage.online</a>) is a community matrimonial platform designed to help Prajapati Samaj families connect and share marriage biodata. We provide a digital platform for profile discovery and communication, not a marriage brokerage or background-verification agency.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">User-Submitted Information</h2>
            <p>
              All profile details, photographs, horoscope/rashi data, educational qualifications, income figures, and family information displayed on prajapatimarriage.online are submitted directly by members or their family representatives. While we enforce email verification and community guidelines, we do not independently verify the accuracy of user-provided statements.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">No Marriage Guarantee</h2>
            <p>
              Registration or upgrading to a paid membership plan on prajapatimarriage.online unlocks platform features (such as expanded profile browsing, filters, and contact visibility) and does not guarantee a match or marriage outcome. Families should always conduct their own personal verification before making matrimonial decisions.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Limitation of Liability</h2>
            <p>
              PrajapatiSamaj and its operators are not liable for any dispute, misrepresentation, or loss arising from interactions or offline meetings between members.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Contact</h2>
            <p>
              Questions or profile abuse reports can be sent to{' '}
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

export default DisclaimerPage;
