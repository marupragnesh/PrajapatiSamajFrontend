import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Sparkles, User, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import SkeletonCard from '../components/common/SkeletonCard';
import EmptyState from '../components/common/EmptyState';
import { getMatches } from '../api/interestApi';
import { resolveImageUrl } from '../utils/imageHelper';
import { useLanguage } from '../context/LanguageContext';
import logger from '../utils/logger';

/**
 * MatchesPage — shows all mutual matches.
 * Features consistent line icons and global footer.
 */
const MatchesPage = () => {
  const navigate = useNavigate();
  const { g } = useLanguage();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      logger.info('MatchesPage loaded');
      setLoading(true);
      try {
        logger.api('GET', '/api/interests/matches');
        const data = await getMatches();
        logger.response('/api/interests/matches', { count: data.length });
        setMatches(data);
      } catch (error) {
        logger.error('Failed to load matches', error);
        toast.error('Could not load matches. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  return (
    <div className="min-h-screen bg-background text-ink flex flex-col transition-colors duration-200">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8 flex-1 w-full">

        {/* Celebratory banner */}
        {!loading && matches.length > 0 && (
          <div className="bg-primary/10 border border-primary/25 rounded-2xl px-6 py-4 mb-6 text-center">
            <p className="text-lg font-bold text-primary flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              <span>You have {matches.length} mutual match{matches.length > 1 ? 'es' : ''}!</span>
            </p>
            <p className="text-sm text-ink-muted mt-1">
              {g.matches.subtitle}
            </p>
          </div>
        )}

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-ink flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-accent" />
            <span>{g.matches.title}</span>
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            {g.matches.subtitle}
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {!loading && matches.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {matches.map((match) => (
              <MatchCard
                key={match.interestRequestId}
                match={match}
                onViewProfile={(profileId) => navigate(`/profiles/${profileId}`)}
              />
            ))}
          </div>
        )}

        {!loading && matches.length === 0 && (
          <EmptyState
            icon={<Sparkles className="w-10 h-10 text-gray-400" />}
            title="No Matches Yet"
            message="No mutual matches yet. Send more interest requests and wait for them to accept!"
          />
        )}
      </main>

      <Footer />
    </div>
  );
};

const MatchCard = ({ match, onViewProfile }) => {
  const { profileId, fullName, age, city, profession, primaryPhotoUrl, matchedAt } = match;

  const formattedDate = matchedAt
    ? new Date(matchedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : '';

  return (
    <div
      onClick={() => onViewProfile(profileId)}
      className="cursor-pointer rounded-2xl border border-primary/30 bg-white dark:bg-card-dark overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
    >
      <div className="h-56 bg-surface overflow-hidden relative flex items-center justify-center">
        {primaryPhotoUrl ? (
          <img
            src={resolveImageUrl(primaryPhotoUrl)}
            alt={fullName}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <User className="w-12 h-12 text-gray-300 dark:text-gray-600 stroke-1" />
          </div>
        )}
        <div className="absolute top-2 right-2 bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Match</span>
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">{fullName}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{age} yrs · {city}</p>
          <p className="text-sm text-primary mt-1 truncate">{profession}</p>
        </div>
        {formattedDate && (
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-3 pt-2 border-t border-border/50">
            Matched on {formattedDate}
          </p>
        )}
      </div>
    </div>
  );
};

export default MatchesPage;
