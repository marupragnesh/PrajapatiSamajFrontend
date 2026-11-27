import Navbar from '../../components/common/Navbar';

/**
 * CancellationRefundPage — Cancellation & Refund Policy for PrajapatiSamaj Matrimonial (prajapatimarriage.online).
 */
const CancellationRefundPage = () => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 flex flex-col">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-10 flex-1 w-full">
        <div className="bg-white dark:bg-card-dark rounded-2xl p-6 sm:p-10 shadow-md border border-border space-y-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Legal &amp; Compliance</span>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mt-1">Cancellation &amp; Refund Policy</h1>
            <p className="text-xs text-gray-400 mt-1">Last updated: November 2026</p>
          </div>

          <div className="prose dark:prose-invert text-sm text-gray-700 dark:text-gray-300 space-y-4 leading-relaxed border-t border-border pt-6">
            <p>
              This policy explains how membership cancellations and refunds are handled for paid plans purchased on{' '}
              <a href="https://prajapatimarriage.online" className="text-primary font-semibold hover:underline">
                prajapatimarriage.online
              </a>{' '}
              (<strong>PrajapatiSamaj</strong>).
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Digital Membership Activation</h2>
            <p>
              Paid membership plans on PrajapatiSamaj are digital services that activate immediately upon successful payment verification via Razorpay. Because digital features (such as unlimited profile browsing, advanced filters, and contact detail access) become available instantly, completed membership activations are generally <strong>non-refundable</strong>.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Eligible Refund Cases</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Duplicate Payment:</strong> If your account was accidentally charged more than once for the same membership upgrade, the duplicate amount will be refunded in full.
              </li>
              <li>
                <strong>Failed Activation:</strong> If payment was debited from your bank/UPI account via Razorpay but your membership was not activated within 24 hours, you are eligible for a full refund or manual plan activation.
              </li>
            </ul>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Refund Timelines</h2>
            <p>
              Once a refund request is verified and approved, it is processed within <strong>5–7 business days</strong> back to your original payment method via Razorpay.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">How to Request a Refund</h2>
            <p>
              Email{' '}
              <a href="mailto:pragneshmaru12112001@gmail.com" className="text-primary font-semibold hover:underline">
                pragneshmaru12112001@gmail.com
              </a>{' '}
              with your registered email address, Razorpay Payment ID, and transaction date. We will review and respond within 2 business days.
            </p>

            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 pt-2">Account Deletion</h2>
            <p>
              You may delete your account at any time from your profile settings. Voluntary account deletion does not entitle a refund for any remaining membership period.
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

export default CancellationRefundPage;
