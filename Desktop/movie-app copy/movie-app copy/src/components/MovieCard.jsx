import React from 'react';
import { useNavigate } from 'react-router-dom';
import { watchlistService } from '../services/movieService';

const MovieCard = ({ movie, onWatchlistChange, showRemoveButton = false }) => {
  const navigate = useNavigate();
  const isInWatchlist = watchlistService.isInWatchlist(movie.imdbID);

  const handleWatchlistToggle = () => {
    if (isInWatchlist) {
      watchlistService.removeFromWatchlist(movie.imdbID);
    } else {
      watchlistService.addToWatchlist(movie);
    }
    
    if (onWatchlistChange) {
      onWatchlistChange();
    }
  };

  const handleRemoveFromWatchlist = () => {
    watchlistService.removeFromWatchlist(movie.imdbID);
    if (onWatchlistChange) {
      onWatchlistChange();
    }
  };

  const handleMovieClick = () => {
    navigate(`/movie/${movie.imdbID}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
      <div className="relative">
        <div onClick={handleMovieClick} className="cursor-pointer">
          {movie.Poster && movie.Poster !== 'N/A' ? (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x400?text=No+Image';
              }}
            />
          ) : (
            <div className="w-full h-64 bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors duration-300">
              <span className="text-gray-500 text-sm">No Image Available</span>
            </div>
          )}
        </div>
        
        {/* Watchlist button */}
        <button
          onClick={handleWatchlistToggle}
          className={`absolute top-2 right-2 p-2 rounded-full shadow-md transition-colors duration-200 ${
            isInWatchlist
              ? 'bg-yellow-500 text-white hover:bg-yellow-600'
              : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
          title={isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          {isInWatchlist ? (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          )}
        </button>

        {/* Remove button for watchlist view */}
        {showRemoveButton && (
          <button
            onClick={handleRemoveFromWatchlist}
            className="absolute top-2 left-2 p-2 bg-red-500 text-white rounded-full shadow-md hover:bg-red-600 transition-colors duration-200"
            title="Remove from watchlist"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
      
      <div className="p-4" onClick={handleMovieClick}>
        <h3 className="font-semibold text-lg mb-2 text-gray-800 line-clamp-2 hover:text-blue-600 transition-colors">
          {movie.Title}
        </h3>
        <p className="text-gray-600 text-sm mb-2">Year: {movie.Year}</p>
        {movie.Type && (
          <p className="text-gray-500 text-xs capitalize">{movie.Type}</p>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
