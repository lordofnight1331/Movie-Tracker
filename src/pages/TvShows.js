import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getPopularTvShows, searchTvShows } from '../services/tmdbApi';
import TvShowCard from '../components/TvShowCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const TvShows = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search');
  
  const [tvShows, setTvShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page] = useState(1);

  useEffect(() => {
    const fetchTvShows = async () => {
      setLoading(true);
      setError(null);

      try {
        let data;
        if (searchQuery) {
          data = await searchTvShows(searchQuery, page);
        } else {
          data = await getPopularTvShows(page);
        }
        setTvShows(data.results);
      } catch (err) {
        setError(err.message || 'Failed to fetch TV shows');
      } finally {
        setLoading(false);
      }
    };

    fetchTvShows();
  }, [searchQuery, page]);

  if (loading) {
    return <LoadingSpinner message="Loading TV shows..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          {searchQuery ? `Search Results for "${searchQuery}"` : 'Popular TV Shows'}
        </h1>
        <p className="text-gray-400">
          {tvShows.length} {tvShows.length === 1 ? 'show' : 'shows'} found
        </p>
      </div>

      {tvShows.length === 0 ? (
        <div className="text-center py-20">
          <svg
            className="w-24 h-24 text-gray-600 mx-auto mb-4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-xl text-gray-400 mb-2">No TV shows found</h3>
          <p className="text-gray-500">Try searching for something else</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {tvShows.map((tvShow) => (
            <TvShowCard key={tvShow.id} tvShow={tvShow} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TvShows;
