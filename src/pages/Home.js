import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTrendingMovies, getTrendingTvShows } from '../services/tmdbApi';
import MovieCard from '../components/MovieCard';
import TvShowCard from '../components/TvShowCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Home = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [trendingTvShows, setTrendingTvShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrendingContent = async () => {
      setLoading(true);
      setError(null);

      try {
        const [moviesData, tvShowsData] = await Promise.all([
          getTrendingMovies(),
          getTrendingTvShows(),
        ]);

        setTrendingMovies(moviesData.results.slice(0, 6));
        setTrendingTvShows(tvShowsData.results.slice(0, 6));
      } catch (err) {
        setError(err.message || 'Failed to fetch trending content');
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingContent();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading trending content..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="mb-16 text-center py-12">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Welcome to <span className="text-accent">MovieTracker</span>
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Discover the latest movies and TV shows. Track your favorites and never miss what's trending.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/movies"
            className="bg-accent hover:bg-accent/80 text-white px-8 py-3 rounded-lg transition-colors font-semibold text-lg"
          >
            Explore Movies
          </Link>
          <Link
            to="/tv-shows"
            className="bg-secondary hover:bg-secondary/80 text-white px-8 py-3 rounded-lg transition-colors font-semibold text-lg border border-white/10"
          >
            Browse TV Shows
          </Link>
        </div>
      </section>

      {/* Trending Movies Section */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Trending Movies</h2>
          <Link
            to="/movies"
            className="text-accent hover:text-accent/80 transition-colors font-medium flex items-center"
          >
            View All
            <svg
              className="w-5 h-5 ml-1"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {trendingMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Trending TV Shows Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Trending TV Shows</h2>
          <Link
            to="/tv-shows"
            className="text-accent hover:text-accent/80 transition-colors font-medium flex items-center"
          >
            View All
            <svg
              className="w-5 h-5 ml-1"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {trendingTvShows.map((tvShow) => (
            <TvShowCard key={tvShow.id} tvShow={tvShow} />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="mt-20 py-12">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Why Choose MovieTracker?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-effect rounded-lg p-6 text-center">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-accent"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Easy Search</h3>
            <p className="text-gray-400">Quickly find any movie or TV show with our powerful search feature</p>
          </div>

          <div className="glass-effect rounded-lg p-6 text-center">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-accent"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Personal Watchlist</h3>
            <p className="text-gray-400">Save your favorite content and build your personal collection</p>
          </div>

          <div className="glass-effect rounded-lg p-6 text-center">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-accent"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Real-time Updates</h3>
            <p className="text-gray-400">Stay updated with the latest trending movies and shows</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
