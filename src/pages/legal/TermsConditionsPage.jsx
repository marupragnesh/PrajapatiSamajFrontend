import Navbar from '../../components/common/Navbar';
import Seo from '../../seo/Seo';

/**
 * TermsConditionsPage — Terms & Conditions for PrajapatiSamaj Matrimonial (prajapatimarriage.online).
 */
const TermsConditionsPage = () => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 flex flex-col">
      <Seo
        title="Terms & Conditions — PrajapatiSamaj Matrimonial"
        description="Read the Terms and Conditions governing registration, profile usage, and memberships on PrajapatiSamaj Matrimonial (prajapatimarriage.online)."
        path="/terms-conditions"
      />
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-10 flex-1 w-full">
        <div className="bg-white dark:bg-card-dark rounded-2xl p-6 sm:p-10 shadow-md border border-border space-y-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Legal &amp; Compliance</span>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mt-1">Terms &amp; Conditions</h1>
            <p className="text-xs text-gray-400 mt-1">Last updated: November 2026</p>
          </div>

          <div className="prose dark:prose-invert text-sm text-gray-700 dark:text-gray-300 space-y-4 leading-relaxed border-t border-border pt-6">
            <p>
              These Terms &amp; Conditions govern your access to and use of{' '}
              <a href="https://prajapatimarriage.online" className="text-primary font-semibold hover:underline">
                prajapatimarriage.online
              </a>{' '}
              (<strong>PrajapatiSamaj</strong>). By creating an account or using the platform, you agree to these terms.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Eligibility</h2>
            <p>
              PrajapatiSamaj is a community matrimonial platform intended solely for individuals of legal marriageable age under Indian law (18+ years for brides, 21+ years for grooms) and their parents, guardians, or authorized family members seeking matrimonial alliances within the Prajapati Samaj community.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Accurate Profile Information</h2>
            <p>
              You agree to provide truthful, accurate, and up-to-date personal, family, educational, and contact details. Creating fake profiles, impersonating another person, uploading inappropriate photos, or misusing member contact information for commercial, promotional, or harassing purposes is strictly prohibited and may result in immediate account termination.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Contact &amp; Privacy Consent</h2>
            <p>
              During registration, you consent to your mobile number and residential address being shared with verified paying members of PrajapatiSamaj in accordance with our Privacy Policy and membership access rules.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Memberships &amp; Payments</h2>
            <p>
              Creating a profile, browsing profiles, and generating A4 marriage biodata PDFs are free. Optional paid membership tiers unlock additional discovery, filter, and contact-viewing features. All payments are processed securely through Razorpay. See our Cancellation &amp; Refund Policy for refund terms.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Intellectual Property</h2>
            <p>
              All platform design, branding, biodata templates, and software on prajapatimarriage.online belong to PrajapatiSamaj / Pragnesh Maru. Users retain ownership of their personal photos and profile details uploaded to the platform.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Limitation of Liability</h2>
            <p>
              PrajapatiSamaj acts solely as a digital matchmaking directory and does not guarantee marriage outcomes or independently verify every user-submitted detail. Families are encouraged to conduct their own due diligence before proceeding with any alliance.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Governing Law</h2>
            <p>
              These terms are governed by the laws of India, with jurisdiction in Gujarat, India.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Contact</h2>
            <p>
              Questions about these terms can be sent to{' '}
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

export default TermsConditionsPage;
