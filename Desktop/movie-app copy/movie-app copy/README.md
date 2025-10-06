# 🎬 MovieLib - Movie Library Application
Movie Library - deployed link :- rohanmovielibrary.netlify.app

A modern, responsive movie browsing and watchlist management application built with React, Vite, and Tailwind CSS.

## ✨ Features

### Core Features
- **Movie Search**: Search for movies using the OMDB API
- **Movie Grid Display**: Beautiful, responsive grid layout showcasing movie posters and details
- **Movie Details Page**: Comprehensive movie information with cast, crew, plot, ratings, and reviews
- **Watchlist Management**: Add movies to your personal watchlist with localStorage persistence
- **Watchlist View**: Dedicated page to view and manage your saved movies
- **Client-Side Routing**: Seamless navigation between different views using React Router

### Additional Features
- **Responsive Design**: Fully responsive layout that works on all device sizes
- **Loading States**: Smooth loading animations and skeleton screens
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Pagination**: Load more movies functionality for better performance
- **Remove from Watchlist**: Easy removal of movies from your watchlist
- **Modern UI**: Clean, modern interface with Tailwind CSS styling

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd movie-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit the `.env` file and add your OMDB API key:
   ```
   VITE_OMDB_API_KEY=your_api_key_here
   ```

4. **Get an OMDB API Key**
   - Visit [OMDB API](http://www.omdbapi.com/apikey.aspx)
   - Request a free API key
   - Add it to your `.env` file

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header component
│   └── MovieCard.jsx       # Reusable movie card component
├── pages/
│   ├── Home.jsx            # Home page with search and movie grid
│   ├── MovieDetails.jsx    # Detailed movie information page
│   ├── Watchlist.jsx       # Watchlist management page
│   └── Contact.jsx         # Contact page
├── services/
│   └── movieService.js     # API service and localStorage utilities
├── App.jsx                 # Main app component with routing
├── main.jsx               # App entry point
└── index.css              # Global styles with Tailwind imports
```

## 🛠️ Technologies Used

- **React 19** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **OMDB API** - Movie database API for fetching movie data
- **localStorage** - Client-side data persistence

## 📱 Features in Detail

### Movie Search & Display
- Search for movies by title
- Display movies in a responsive grid layout
- Show movie posters, titles, years, and types
- Handle missing images gracefully
- Pagination support for large result sets
- Click on any movie to view detailed information

### Movie Details Page
- Comprehensive movie information including plot, cast, and crew
- Movie ratings from multiple sources (IMDb, Rotten Tomatoes, etc.)
- Genre tags and detailed movie metadata
- User reviews section with star ratings
- Watchlist integration on the details page
- Responsive design optimized for all screen sizes

### Watchlist Management
- Add movies to watchlist with a single click
- Visual feedback for watchlist status
- Persistent storage using localStorage
- Remove movies from watchlist
- Clear entire watchlist option

### User Experience
- Responsive design for all screen sizes
- Loading states and error handling
- Smooth animations and transitions
- Accessible navigation and interactions

## 🎨 Design Features

- **Modern UI**: Clean, minimalist design with excellent typography
- **Responsive Grid**: Adaptive movie grid that works on mobile, tablet, and desktop
- **Interactive Elements**: Hover effects, focus states, and smooth transitions
- **Color Scheme**: Professional blue and gray color palette
- **Icons**: SVG icons for better scalability and performance

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 API Usage

The application uses the OMDB API for movie data:

- **Search Endpoint**: Search for movies by title
- **Details Endpoint**: Get detailed movie information
- **Rate Limiting**: Free tier includes 1000 requests per day
- **Error Handling**: Graceful handling of API errors and rate limits

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npx vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Upload dist folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OMDB API](http://www.omdbapi.com/) for providing movie data
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework
- [React](https://reactjs.org/) for the amazing framework
- [Vite](https://vitejs.dev/) for the fast build tool

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Contact us through the Contact page in the app
- Email: contact@movielib.com

---

**Happy Movie Watching! 🍿**
