import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { watchlistService } from '../services/movieService';
import MovieCard from '../components/MovieCard';

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWatchlist();
  }, []);

  const loadWatchlist = () => {
    setLoading(true);
    try {
      const movies = watchlistService.getWatchlist();
      setWatchlist(movies);
    } catch (error) {
      console.error('Error loading watchlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWatchlistChange = () => {
    loadWatchlist();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            My Watchlist
          </h1>
          <p className="text-gray-600 text-lg">
            Movies you've saved for later viewing
          </p>
        </div>

        {/* Watchlist Stats */}
        {watchlist.length > 0 && (
          <div className="max-w-4xl mx-auto mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Your Movie Collection
                  </h3>
                  <p className="text-gray-600">
                    {watchlist.length} movie{watchlist.length !== 1 ? 's' : ''} in your watchlist
                  </p>
                </div>
                <div className="text-right">
                  <Link
                    to="/"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add More Movies
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your watchlist...</p>
          </div>
        )}

        {/* Watchlist Movies */}
        {!loading && watchlist.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {watchlist.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onWatchlistChange={handleWatchlistChange}
                showRemoveButton={true}
              />
            ))}
          </div>
        )}

        {/* Empty Watchlist */}
        {!loading && watchlist.length === 0 && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="text-gray-400 text-8xl mb-6">🎬</div>
              <h3 className="text-2xl font-semibold text-gray-600 mb-4">
                Your watchlist is empty
              </h3>
              <p className="text-gray-500 mb-8">
                Start building your movie collection by searching for movies and adding them to your watchlist.
              </p>
              <Link
                to="/"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Discover Movies
              </Link>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        {!loading && watchlist.length > 0 && (
          <div className="max-w-4xl mx-auto mt-12">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Quick Actions
              </h3>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to clear your entire watchlist?')) {
                      watchlist.forEach(movie => {
                        watchlistService.removeFromWatchlist(movie.imdbID);
                      });
                      handleWatchlistChange();
                    }
                  }}
                  className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                >
                  Clear All Movies
                </button>
                <Link
                  to="/"
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Browse More Movies
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Watchlist;
