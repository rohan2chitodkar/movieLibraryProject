# 🚀 Quick Setup Guide

## Step 1: Get Your OMDB API Key

1. Visit [OMDB API](http://www.omdbapi.com/apikey.aspx)
2. Click "Request API Key"
3. Fill out the form with your email and purpose
4. Check your email for the API key

## Step 2: Configure Environment Variables

1. Open the `.env` file in your project root
2. Replace `your_api_key_here` with your actual OMDB API key:
   ```
   VITE_OMDB_API_KEY=your_actual_api_key_here
   ```

## Step 3: Start the Application

```bash
npm run dev
```

## Step 4: Open in Browser

Navigate to `http://localhost:5173`

## 🎯 What You Can Do Now

- **Search Movies**: Use the search bar to find movies
- **View Movie Details**: Click on any movie card to see comprehensive information
- **Add to Watchlist**: Click the star icon on any movie card or details page
- **View Watchlist**: Click "My Watchlist" in the navigation
- **Remove Movies**: Use the X button on watchlist items
- **Read Reviews**: Check out user reviews on movie detail pages
- **Responsive Design**: Test on different screen sizes

## 🔧 Troubleshooting

### API Key Issues
- Make sure your API key is correct
- Check that the `.env` file is in the project root
- Restart the development server after changing the API key

### No Movies Showing
- Check your internet connection
- Verify your API key is valid
- Check the browser console for error messages

### Styling Issues
- Make sure Tailwind CSS is properly installed
- Check that the CSS imports are correct

## 📱 Features Overview

✅ **Movie Search** - Search for movies by title  
✅ **Responsive Grid** - Beautiful movie display on all devices  
✅ **Movie Details Page** - Comprehensive movie information with reviews  
✅ **Watchlist Management** - Add/remove movies with localStorage  
✅ **Client-Side Routing** - Navigate between pages  
✅ **Loading States** - Smooth loading animations  
✅ **Error Handling** - User-friendly error messages  
✅ **Modern UI** - Clean, professional design  

## 🎬 Ready to Explore!

Your MovieLib application is now ready to use! Start by searching for your favorite movies and building your personal watchlist.
