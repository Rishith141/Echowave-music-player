# 🎵 EchoWave - Horror-Themed Music Player

A modern, dark-themed music player built with React and Vite. EchoWave features a horror-inspired UI with smooth animations, playlist management, and an immersive audio experience.

![EchoWave](https://img.shields.io/badge/EchoWave-Music%20Player-red?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.0-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-purple?style=for-the-badge&logo=vite)

## ✨ Features

- 🎨 **Horror-Themed UI** - Dark red/black color scheme with eerie animations
- 🎵 **Music Player** - Full-featured audio player with play/pause, loop, and auto-play
- 📋 **Playlist Management** - Create, edit, and manage custom playlists
- 🔍 **Search** - Search through your music library
- ❤️ **Liked Songs** - Save your favorite tracks
- 🎭 **Trending Section** - Discover popular tracks
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🎯 **Smooth Animations** - Glitch effects, flicker animations, and shadow pulses

## 🛠️ Tech Stack

- **Frontend**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Styling**: Tailwind CSS 3.3.3
- **Routing**: React Router DOM 7.9.6
- **HTTP Client**: Axios 1.13.2
- **Icons**: Lucide React 0.555.0
- **Backend**: JSON Server (for local data)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rishith141/Echowave-music-player.git
   cd Echowave-music-player
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🚀 Getting Started

1. **Start the JSON Server** (for songs/playlists data)
   ```bash
   npm run server
   ```
   This will start the server on `http://localhost:5000`

2. **Start the Development Server** (in a new terminal)
   ```bash
   npm run dev
   ```
   This will start the app on `http://localhost:5173`

3. **Open your browser**
   Navigate to `http://localhost:5173` to see the app

## 📁 Project Structure

```
Echowave-music-player/
├── public/
│   ├── covers/          # Album cover images
│   └── Music/           # Audio files
├── src/
│   ├── components/      # React components
│   │   ├── AudioPlayer.jsx
│   │   ├── Sidebar.jsx
│   │   ├── SongCard.jsx
│   │   └── PlaylistCard.jsx
│   ├── context/         # React Context providers
│   │   └── AudioContext.jsx
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── Songs.jsx
│   │   ├── Playlists.jsx
│   │   └── ...
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── db.json              # JSON database (songs, playlists)
├── tailwind.config.js   # Tailwind configuration
└── package.json         # Dependencies and scripts
```

## 🎨 Customization

### Adding Songs

1. Add audio files to `public/Music/`
2. Add cover images to `public/covers/`
3. Update `db.json` with song information:
   ```json
   {
     "id": "unique-id",
     "title": "Song Title",
     "artist": "Artist Name",
     "duration": "3:45",
     "genre": "Genre",
     "coverUrl": "/covers/cover.jpg",
     "audioUrl": "/Music/song.mp3"
   }
   ```

### Creating Playlists

1. Add playlist entry to `db.json`:
   ```json
   {
     "id": "playlist-id",
     "name": "Playlist Name",
     "coverUrl": "/covers/playlist-cover.jpg",
     "songIds": ["song-id-1", "song-id-2"]
   }
   ```

### Theme Customization

Edit `tailwind.config.js` to customize colors:
```javascript
colors: {
  dark: '#0f0f0f',
  'dark-elevated': '#1a1a1a',
  primary: '#dc2626',  // Red color
  secondary: '#ef4444',
  accent: '#7f1d1d'
}
```

## 🎮 Usage

- **Play Music**: Click on any song card to play
- **Add to Playlist**: Click the "+" icon on a song card
- **Create Playlist**: Use the playlist manager
- **Search**: Use the search bar to find songs
- **Like Songs**: Click the heart icon to save favorites

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start JSON server
- `npm run lint` - Run ESLint

## 🌟 Features in Detail

### Audio Player
- Play/Pause controls
- Loop functionality
- Auto-play next song
- Progress tracking
- Volume control

### Playlist Management
- Create custom playlists
- Add/remove songs
- Default playlists (Chill Vibes, Workout Boost, Top Hits)
- Random song selection for default playlists

### UI/UX
- Horror-themed dark mode
- Smooth transitions and animations
- Responsive grid layouts
- Glass-morphism effects
- Custom scrollbars

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Rishith141**
- GitHub: [@Rishith141](https://github.com/Rishith141)

## 🙏 Acknowledgments

- Built with React and Vite
- Styled with Tailwind CSS
- Icons by Lucide React
- Horror theme inspired by dark aesthetics

---

**Enjoy your music with EchoWave! 🎵**
