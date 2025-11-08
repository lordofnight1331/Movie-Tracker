import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTvShowDetails, IMAGE_BASE_URL } from '../services/tmdbApi';
import useWatchlist from '../hooks/useWatchlist';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Toast from '../components/Toast';

const TvShowDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  
  const [tvShow, setTvShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const inWatchlist = tvShow ? isInWatchlist(tvShow.id, 'tv') : false;

  useEffect(() => {
    const fetchTvShowDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getTvShowDetails(id);
        setTvShow(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch TV show details');
      } finally {
        setLoading(false);
      }
    };

    fetchTvShowDetails();
  }, [id]);

  const handleWatchlistToggle = () => {
    if (!tvShow) return;

    const watchlistItem = {
      id: tvShow.id,
      name: tvShow.name,
      title: tvShow.name,
      poster_path: tvShow.poster_path,
      vote_average: tvShow.vote_average,
      first_air_date: tvShow.first_air_date,
      media_type: 'tv',
    };

    if (inWatchlist) {
      removeFromWatchlist(tvShow.id, 'tv');
      setToast({ message: 'Removed from watchlist!', type: 'info' });
    } else {
      addToWatchlist(watchlistItem);
      setToast({ message: 'Added to watchlist!', type: 'success' });
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading TV show details..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={() => navigate('/tv-shows')} />;
  }

  if (!tvShow) {
    return <ErrorMessage message="TV show not found" />;
  }

  const backdropUrl = tvShow.backdrop_path
    ? `${IMAGE_BASE_URL}/original${tvShow.backdrop_path}`
    : null;

  const posterUrl = tvShow.poster_path
    ? `${IMAGE_BASE_URL}/w500${tvShow.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const firstAirYear = tvShow.first_air_date
    ? new Date(tvShow.first_air_date).getFullYear()
    : 'N/A';

  return (
    <div className="fade-in">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Backdrop */}
      {backdropUrl && (
        <div className="absolute top-0 left-0 w-full h-96 opacity-20">
          <img
            src={backdropUrl}
            alt={tvShow.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary"></div>
        </div>
      )}

      {/* Content */}
      <div className="relative container mx-auto px-4 pt-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-gray-400 hover:text-white transition-colors flex items-center"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="flex-shrink-0">
            <img
              src={posterUrl}
              alt={tvShow.name}
              className="w-full md:w-80 rounded-lg shadow-2xl"
            />
          </div>

          {/* Details */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              {tvShow.name}
            </h1>
            
            {tvShow.tagline && (
              <p className="text-xl text-gray-400 italic mb-4">{tvShow.tagline}</p>
            )}

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="text-gray-300">{firstAirYear}</span>
              {tvShow.number_of_seasons && (
                <>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-300">
                    {tvShow.number_of_seasons} {tvShow.number_of_seasons === 1 ? 'Season' : 'Seasons'}
                  </span>
                </>
              )}
              {tvShow.vote_average > 0 && (
                <>
                  <span className="text-gray-300">•</span>
                  <div className="flex items-center bg-accent/20 px-3 py-1 rounded-full">
                    <svg
                      className="w-5 h-5 text-accent mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-white font-semibold">{tvShow.vote_average.toFixed(1)}</span>
                  </div>
                </>
              )}
            </div>

            {/* Genres */}
            {tvShow.genres && tvShow.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {tvShow.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="bg-secondary/50 text-gray-300 px-3 py-1 rounded-full text-sm border border-white/10"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Watchlist Button */}
            <button
              onClick={handleWatchlistToggle}
              className={`mb-6 px-6 py-3 rounded-lg font-semibold transition-all flex items-center ${
                inWatchlist
                  ? 'bg-gray-700 hover:bg-gray-600 text-white'
                  : 'bg-accent hover:bg-accent/80 text-white'
              }`}
            >
              <svg
                className="w-5 h-5 mr-2"
                fill={inWatchlist ? 'currentColor' : 'none'}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              {inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            </button>

            {/* Overview */}
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-white mb-3">Overview</h2>
              <p className="text-gray-300 leading-relaxed">
                {tvShow.overview || 'No overview available.'}
              </p>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {tvShow.status && (
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Status</h3>
                  <p className="text-white font-medium">{tvShow.status}</p>
                </div>
              )}
              {tvShow.number_of_episodes && (
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Episodes</h3>
                  <p className="text-white font-medium">{tvShow.number_of_episodes}</p>
                </div>
              )}
              {tvShow.episode_run_time && tvShow.episode_run_time.length > 0 && (
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Episode Runtime</h3>
                  <p className="text-white font-medium">{tvShow.episode_run_time[0]} min</p>
                </div>
              )}
              {tvShow.original_language && (
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Language</h3>
                  <p className="text-white font-medium uppercase">
                    {tvShow.original_language}
                  </p>
                </div>
              )}
            </div>

            {/* Cast */}
            {tvShow.credits?.cast && tvShow.credits.cast.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold text-white mb-4">Cast</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {tvShow.credits.cast.slice(0, 8).map((person) => (
                    <div key={person.id} className="text-center">
                      <img
                        src={
                          person.profile_path
                            ? `${IMAGE_BASE_URL}/w185${person.profile_path}`
                            : 'https://via.placeholder.com/185x278?text=No+Image'
                        }
                        alt={person.name}
                        className="w-full rounded-lg mb-2"
                      />
                      <p className="text-white text-sm font-medium">{person.name}</p>
                      <p className="text-gray-400 text-xs">{person.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TvShowDetail;
