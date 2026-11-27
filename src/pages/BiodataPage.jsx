import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FileText, Sparkles } from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Spinner from '../components/common/Spinner';
import BiodataPreview from '../components/biodata/BiodataPreview';
import { createOrder, verifyPayment, getPaymentStatus } from '../api/paymentApi';
import { getMyProfile } from '../api/profileApi';
import { useLanguage } from '../context/LanguageContext';
import logger from '../utils/logger';

/**
 * BiodataPage — Dedicated Marriage Biodata Studio Page.
 * Accessible from Navbar /biodata.
 * Allows users to choose from traditional themes, preview auto-filled biodata, and download PDF.
 */
const BiodataPage = () => {
  const { g } = useLanguage();
  const [status, setStatus] = useState({ contactUnlocked: false, filtersUnlocked: false, biodataUnlocked: false });
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processingPay, setProcessingPay] = useState(false);

  // ONLY Level 1 / Level 2 / Level 3 (status.biodataUnlocked) unlocks Marriage Biodata PDF Download
  const isUnlocked = Boolean(status.biodataUnlocked);

  const fetchData = async () => {
    try {
      const [statusData, profileData] = await Promise.all([
        getPaymentStatus(),
        getMyProfile().catch(() => null),
      ]);
      setStatus(statusData);
      setProfile(profileData);
    } catch (error) {
      logger.error('Failed to load Biodata Studio data', error);
      toast.error('Could not load profile details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handlePay = async () => {
    setProcessingPay(true);
    try {
      const order = await createOrder('LEVEL_1');

      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: 'Prajapati Samaj',
        description: '2-Month Level 1 Membership (₹99 - Biodata PDF Download & All Profiles)',
        handler: async (response) => {
          try {
            const result = await verifyPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            if (result.success) {
              toast.success('Congratulations! Level 1 Membership Activated!');
              await fetchData();
            } else {
              toast.error(result.message || 'Payment verification failed.');
            }
          } catch (error) {
            logger.error('Payment verification failed', error.response?.data);
            toast.error('Payment verification error. Contact support if deducted.');
          } finally {
            setProcessingPay(false);
          }
        },
        modal: {
          ondismiss: () => {
            setProcessingPay(false);
          },
        },
        theme: { color: '#B5451B' },
      };

      if (!window.Razorpay) {
        toast.error('Payment gateway unavailable. Please refresh and try again.');
        setProcessingPay(false);
        return;
      }

      const razorpay = new window.Razorpay(options);
      razorpay.on('payment.failed', () => {
        toast.error('Payment failed. Please try again.');
        setProcessingPay(false);
      });
      razorpay.open();
    } catch (error) {
      logger.error('Payment initialization failed', error.response?.data);
      toast.error(error.response?.data?.message || 'Could not initiate payment.');
      setProcessingPay(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-ink flex flex-col transition-colors duration-200">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8 flex-1 w-full">
        {/* Page Banner */}
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-accent/15 text-accent border border-accent/25">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>Traditional Marriage Biodata Generator</span>
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-extrabold text-primary flex items-center justify-center gap-2.5">
            <FileText className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
            <span>{g.biodata.title}</span>
          </h1>
          <p className="text-sm text-ink-muted max-w-xl mx-auto">
            {g.biodata.subtitle}
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        ) : (
          <BiodataPreview
            profile={profile}
            isUnlocked={isUnlocked}
            onPayNow={handlePay}
            userEmail={profile?.email}
          />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default BiodataPage;
