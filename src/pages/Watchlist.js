import React from 'react';
import { Link } from 'react-router-dom';
import useWatchlist from '../hooks/useWatchlist';
import MovieCard from '../components/MovieCard';
import TvShowCard from '../components/TvShowCard';

const Watchlist = () => {
  const { watchlist, clearWatchlist } = useWatchlist();

  const movies = watchlist.filter((item) => item.media_type === 'movie');
  const tvShows = watchlist.filter((item) => item.media_type === 'tv');

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">My Watchlist</h1>
          <p className="text-gray-400">
            {watchlist.length} {watchlist.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>
        {watchlist.length > 0 && (
          <button
            onClick={clearWatchlist}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      {watchlist.length === 0 ? (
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
            <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
          <h3 className="text-2xl text-gray-400 mb-2">Your watchlist is empty</h3>
          <p className="text-gray-500 mb-6">Start adding movies and TV shows to track what you want to watch</p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/movies"
              className="bg-accent hover:bg-accent/80 text-white px-6 py-3 rounded-lg transition-colors font-medium"
            >
              Browse Movies
            </Link>
            <Link
              to="/tv-shows"
              className="bg-secondary hover:bg-secondary/80 text-white px-6 py-3 rounded-lg transition-colors font-medium border border-white/10"
            >
              Browse TV Shows
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Movies Section */}
          {movies.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6">
                Movies ({movies.length})
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {movies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>
          )}

          {/* TV Shows Section */}
          {tvShows.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">
                TV Shows ({tvShows.length})
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {tvShows.map((tvShow) => (
                  <TvShowCard key={tvShow.id} tvShow={tvShow} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default Watchlist;
