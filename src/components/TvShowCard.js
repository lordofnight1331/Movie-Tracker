import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../services/tmdbApi';

const TvShowCard = React.memo(({ tvShow }) => {
  const posterUrl = tvShow.poster_path
    ? `${IMAGE_BASE_URL}/w500${tvShow.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const title = tvShow.name || tvShow.title;
  const releaseDate = tvShow.first_air_date || tvShow.release_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';
  const rating = tvShow.vote_average ? tvShow.vote_average.toFixed(1) : 'N/A';

  return (
    <Link
      to={`/tv-show/${tvShow.id}`}
      className="group block card-hover fade-in"
    >
      <div className="bg-secondary rounded-lg overflow-hidden shadow-lg h-full">
        {/* Poster Image */}
        <div className="relative overflow-hidden aspect-[2/3]">
          <img
            src={posterUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
          
          {/* Rating Badge */}
          {rating !== 'N/A' && (
            <div className="absolute top-2 right-2 bg-accent/90 backdrop-blur-sm text-white px-2 py-1 rounded-full text-sm font-bold flex items-center">
              <svg
                className="w-4 h-4 mr-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {rating}
            </div>
          )}

          {/* TV Badge */}
          <div className="absolute top-2 left-2 bg-blue-600/90 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-bold">
            TV
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4">
          <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-accent transition-colors">
            {title}
          </h3>
          <div className="flex items-center justify-between text-gray-400 text-sm">
            <span>{year}</span>
            {tvShow.vote_count && (
              <span className="flex items-center">
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {tvShow.vote_count}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
});

export default TvShowCard;
