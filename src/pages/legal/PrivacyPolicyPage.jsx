import Navbar from '../../components/common/Navbar';
import Seo from '../../seo/Seo';

/**
 * PrivacyPolicyPage — Privacy Policy for PrajapatiSamaj Matrimonial (prajapatimarriage.online).
 */
const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 flex flex-col">
      <Seo
        title="Privacy Policy — PrajapatiSamaj Matrimonial"
        description="Read the Privacy Policy for PrajapatiSamaj Matrimonial (prajapatimarriage.online) explaining how your profile, photos, and contact information are collected, protected, and shared."
        path="/privacy-policy"
      />
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-10 flex-1 w-full">
        <div className="bg-white dark:bg-card-dark rounded-2xl p-6 sm:p-10 shadow-md border border-border space-y-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Legal &amp; Compliance</span>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mt-1">Privacy Policy</h1>
            <p className="text-xs text-gray-400 mt-1">Last updated: November 2026</p>
          </div>

          <div className="prose dark:prose-invert text-sm text-gray-700 dark:text-gray-300 space-y-4 leading-relaxed border-t border-border pt-6">
            <p>
              This Privacy Policy explains how <strong>PrajapatiSamaj</strong> (operated at{' '}
              <a href="https://prajapatimarriage.online" className="text-primary font-semibold hover:underline">
                prajapatimarriage.online
              </a>
              ) collects, uses, displays, and protects your personal and family information when you register or use our community matrimonial platform.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Account Information:</strong> Email address, authentication credentials (or Google Sign-In identity), and OTP verification records.
              </li>
              <li>
                <strong>Matrimonial Profile Details:</strong> Name, surname, gender, date of birth, age, marital status, height, weight, diet, education, profession, income, gotra/horoscope details, and family details (father and mother names and occupations).
              </li>
              <li>
                <strong>Contact &amp; Location Details:</strong> State, city, pincode, residential address, and mobile number(s).
              </li>
              <li>
                <strong>Photos &amp; Biodata:</strong> Profile photographs uploaded by you and partner expectations saved for matchmaking.
              </li>
              <li>
                <strong>Payment Records:</strong> Transaction IDs and membership tier status processed securely via Razorpay (we do not store card numbers or UPI PINs).
              </li>
            </ul>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">How We Use Information</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To create and display your matrimonial profile to community members on prajapatimarriage.online</li>
              <li>To enable profile discovery, search, likes, interest requests, and mutual matches</li>
              <li>To generate downloadable A4 marriage biodata PDFs from your profile</li>
              <li>To activate paid membership plans and verify contact unlock permissions</li>
              <li>To send essential account verification OTPs and support responses</li>
            </ul>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Contact &amp; Address Privacy</h2>
            <p>
              By default, your mobile number is masked and your residential address is hidden from non-owners. Contact details and residential address are made visible only to authorized verified paying members in accordance with your registration consent and platform membership rules.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Data Sharing &amp; Storage</h2>
            <p>
              We do not sell, rent, or trade your personal information to third-party marketers. Photos are stored securely using Cloudinary, payments are processed via Razorpay, and account emails are sent via verified transactional mail services solely to operate prajapatimarriage.online.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Your Rights &amp; Account Deletion</h2>
            <p>
              You may edit your profile, update partner expectations, or remove photos at any time. You may also permanently delete your account and associated profile data directly from your profile settings using OTP verification.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy periodically. Any updates will be published on this page at prajapatimarriage.online/privacy-policy with a revised date.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Contact</h2>
            <p>
              Questions or privacy requests can be sent to{' '}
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

export default PrivacyPolicyPage;
