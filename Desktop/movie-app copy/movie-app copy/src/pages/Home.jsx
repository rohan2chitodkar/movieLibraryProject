import React, { useState, useEffect } from 'react';
import { movieService } from '../services/movieService';
import MovieCard from '../components/MovieCard';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [watchlistUpdated, setWatchlistUpdated] = useState(0);

  // Load popular movies on component mount
  useEffect(() => {
    loadPopularMovies();
  }, []);

  const loadPopularMovies = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await movieService.getPopularMovies();
      if (result.error) {
        setError(result.error);
      } else {
        setMovies(result.movies || []);
        setHasMore(result.hasMore);
      }
    } catch (err) {
      setError('Failed to load movies. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      loadPopularMovies();
      return;
    }

    setLoading(true);
    setError('');
    setCurrentPage(1);
    
    try {
      const result = await movieService.searchMovies(searchQuery.trim());
      if (result.error) {
        setError(result.error);
        setMovies([]);
      } else {
        setMovies(result.movies || []);
        setHasMore(result.hasMore);
      }
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreMovies = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const query = searchQuery.trim() || 'movie'; // Use 'movie' for popular movies
      const result = await movieService.searchMovies(query, currentPage + 1);
      
      if (result.movies && result.movies.length > 0) {
        setMovies(prev => [...prev, ...result.movies]);
        setCurrentPage(prev => prev + 1);
        setHasMore(result.hasMore);
      }
    } catch (err) {
      setError('Failed to load more movies.');
    } finally {
      setLoading(false);
    }
  };

  const handleWatchlistChange = () => {
    setWatchlistUpdated(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Discover Amazing Movies
          </h1>
          <p className="text-gray-600 text-lg">
            Search for your favorite movies and add them to your watchlist
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-8">
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for movies..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>
          
          {/* Clear search button */}
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                loadPopularMovies();
              }}
              className="mt-2 text-blue-600 hover:text-blue-800 text-sm"
            >
              Clear search and show popular movies
            </button>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          </div>
        )}

        {/* Movies Grid */}
        {movies.length > 0 && (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                {searchQuery ? `Search Results for "${searchQuery}"` : 'Popular Movies'}
              </h2>
              <p className="text-gray-600">
                Found {movies.length} movie{movies.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onWatchlistChange={handleWatchlistChange}
                />
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="text-center mt-8">
                <button
                  onClick={loadMoreMovies}
                  disabled={loading}
                  className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? 'Loading...' : 'Load More Movies'}
                </button>
              </div>
            )}
          </>
        )}

        {/* No Results */}
        {!loading && movies.length === 0 && !error && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🎬</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No movies found
            </h3>
            <p className="text-gray-500">
              Try searching for a different movie title
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && movies.length === 0 && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading movies...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
