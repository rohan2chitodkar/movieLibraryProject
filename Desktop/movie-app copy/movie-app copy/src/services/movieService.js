// Movie service for API interactions
const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'demo';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

export const movieService = {
  // Search for movies by title
  async searchMovies(query, page = 1) {
    try {
      const response = await fetch(
        `${OMDB_BASE_URL}?s=${encodeURIComponent(query)}&apikey=${OMDB_API_KEY}&page=${page}&type=movie`
      );
      const data = await response.json();
      
      if (data.Response === 'True') {
        return {
          movies: data.Search,
          totalResults: parseInt(data.totalResults),
          currentPage: page,
          hasMore: data.Search.length === 10
        };
      } else {
        return {
          movies: [],
          totalResults: 0,
          currentPage: page,
          hasMore: false,
          error: data.Error
        };
      }
    } catch (error) {
      console.error('Error searching movies:', error);
      return {
        movies: [],
        totalResults: 0,
        currentPage: page,
        hasMore: false,
        error: 'Failed to fetch movies. Please try again.'
      };
    }
  },

  // Get popular movies (using a predefined search)
  async getPopularMovies(page = 1) {
    // Use a broad search term to get popular movies
    return this.searchMovies('movie', page);
  },

  // Get movie details by IMDb ID
  async getMovieDetails(imdbID) {
    try {
      const response = await fetch(
        `${OMDB_BASE_URL}?i=${imdbID}&apikey=${OMDB_API_KEY}&plot=full`
      );
      const data = await response.json();
      
      if (data.Response === 'True') {
        return data;
      } else {
        throw new Error(data.Error || 'Movie not found');
      }
    } catch (error) {
      console.error('Error fetching movie details:', error);
      throw error;
    }
  },

  // Get movie reviews and ratings (mock data for demonstration)
  async getMovieReviews() {
    // Since OMDB doesn't provide reviews, we'll create mock data
    // In a real application, you'd integrate with a reviews API like TMDB
    const mockReviews = [
      {
        id: 1,
        author: "Movie Critic",
        rating: Math.floor(Math.random() * 5) + 1,
        comment: "An excellent film with outstanding performances and compelling storytelling.",
        date: "2024-01-15"
      },
      {
        id: 2,
        author: "Film Enthusiast",
        rating: Math.floor(Math.random() * 5) + 1,
        comment: "Great cinematography and direction. Highly recommended for movie lovers.",
        date: "2024-01-10"
      },
      {
        id: 3,
        author: "Cinema Fan",
        rating: Math.floor(Math.random() * 5) + 1,
        comment: "One of the best movies I've seen this year. Amazing plot twists!",
        date: "2024-01-08"
      }
    ];
    
    return new Promise(resolve => {
      setTimeout(() => resolve(mockReviews), 500); // Simulate API delay
    });
  }
};

// Local storage utilities for watchlist
export const watchlistService = {
  getWatchlist() {
    try {
      const watchlist = localStorage.getItem('movieWatchlist');
      return watchlist ? JSON.parse(watchlist) : [];
    } catch (error) {
      console.error('Error getting watchlist:', error);
      return [];
    }
  },

  addToWatchlist(movie) {
    try {
      const watchlist = this.getWatchlist();
      const existingMovie = watchlist.find(item => item.imdbID === movie.imdbID);
      
      if (!existingMovie) {
        watchlist.push(movie);
        localStorage.setItem('movieWatchlist', JSON.stringify(watchlist));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error adding to watchlist:', error);
      return false;
    }
  },

  removeFromWatchlist(imdbID) {
    try {
      const watchlist = this.getWatchlist();
      const updatedWatchlist = watchlist.filter(movie => movie.imdbID !== imdbID);
      localStorage.setItem('movieWatchlist', JSON.stringify(updatedWatchlist));
      return true;
    } catch (error) {
      console.error('Error removing from watchlist:', error);
      return false;
    }
  },

  isInWatchlist(imdbID) {
    const watchlist = this.getWatchlist();
    return watchlist.some(movie => movie.imdbID === imdbID);
  }
};
