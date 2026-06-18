# FindFace Facial Recognition System Dashboard

A comprehensive Next.js dashboard for managing and monitoring multiple FindFace FRS servers with intelligent data synchronization and caching.

## 🚀 Features

### ✅ Completed Implementation

1. **Multi-Server Configuration**
   - JSON-based configuration in `/config/config.json`
   - Support for multiple FRS servers with individual tokens
   - Configurable refresh intervals

2. **Intelligent Data Management**
   - Fetches from 3 API endpoints per server:
     - `GET /cards/humans/` - Card list
     - `GET /objects/faces/` - Face data with thumbnails
     - `GET /watch-lists/{id}/` - Watchlist information
   - Smart caching with memory + localStorage
   - Automatic data deduplication by card_id
   - Graceful error handling for failed servers

3. **Auto-Sync & Manual Refresh**
   - Background auto-refresh every N hours (configurable)
   - Manual "🔄 Refresh Now" button
   - Real-time sync status updates
   - Progress tracking and error reporting

4. **Modern UI/UX**
   - OptiExacta branding with theme-aware logo
   - Dark/light mode support
   - Responsive card grid layout
   - Real-time search and filtering
   - Sync status indicators
   - Loading states and error boundaries

5. **Production Ready**
   - TypeScript throughout
   - Error handling and fallbacks
   - Hydration-safe components
   - Performance optimized with caching

## 📁 Project Structure

```
├── config/
│   ├── config.json         # Multi-server configuration
│   └── config.ts          # TypeScript config loader
├── lib/
│   ├── api.ts             # Main FRS data manager + caching
│   └── types.ts           # TypeScript interfaces
├── components/_comps/
│   ├── DashboardPage.tsx  # Main dashboard with cards + sync status
│   ├── DashboardHome.tsx  # Legacy server list view
│   ├── ThemeAwareLogo.tsx # Hydration-safe logo component
│   └── ...               # Other UI components
└── public/
    ├── oe-logo-black.png  # OptiExacta logo (light theme)
    └── oe-logo-white.png  # OptiExacta logo (dark theme)
```

## 🔧 Configuration

Edit `/config/config.json` to configure your FRS servers:

```json
{
  "refreshIntervalHours": 12,
  "servers": [
    {
      "name": "FRS-Server-1",
      "baseURL": "http://172.20.1.11:8080/api",
      "token": "your_jwt_token_here",
      "location": "Data Center A"
    }
  ],
  "cacheSettings": {
    "maxAgeMinutes": 60,
    "enableLocalStorage": true,
    "enableMemoryCache": true
  }
}
```

## 🏃‍♂️ Running the Application

### Ubuntu 18.04 Users
This workspace is now compatible with Ubuntu 18.04! See [INSTALLATION_18.04.md](INSTALLATION_18.04.md) for detailed setup instructions and [UBUNTU_18.04_COMPATIBILITY.md](UBUNTU_18.04_COMPATIBILITY.md) for compatibility notes.

```bash
# Quick setup for Ubuntu 18.04
chmod +x setup.sh
./setup.sh

# Or manually
npm install
npm run dev
```

### Standard Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm run start
```

## 🎯 Key Components

### FRSDataManager (`lib/api.ts`)
- **Singleton class** managing all server communications
- **Smart Caching**: Memory + localStorage with TTL
- **Auto-refresh**: Configurable interval-based updates
- **Event System**: Real-time sync status updates
- **Error Recovery**: Graceful handling of server failures

### DashboardPage (`components/_comps/DashboardPage.tsx`)
- **Unified View**: Shows all cards from all servers
- **Sync Status**: Last sync, next sync, server health
- **Manual Refresh**: Force update button
- **Search & Filter**: Real-time card search
- **Responsive Grid**: Adaptive card layout

### Configuration System
- **JSON Config**: Easy server management
- **TypeScript Types**: Full type safety
- **Backward Compatible**: Works with existing components

## 🔄 Data Flow

1. **Initial Load**: `frsDataManager.getAllCards()` checks cache first
2. **Auto-refresh**: Timer triggers every `refreshIntervalHours`
3. **Server Fetch**: Parallel requests to all 3 endpoints per server
4. **Data Merge**: Cards + faces + watchlists → unified format
5. **Deduplication**: Remove duplicates by `card_id`
6. **Cache Update**: Store in memory + localStorage
7. **UI Update**: Real-time status updates via event system

## 🎨 UI Features

- **OptiExacta Branding**: Company logo with theme switching
- **Sync Dashboard**: Visual status of data synchronization
- **Card Grid**: Beautiful card layout with thumbnails
- **Search**: Filter by name, watchlist, server, card ID
- **Theme Support**: Dark/light mode with proper SSR handling
- **Error States**: Graceful handling of loading/error states

## 🔧 Technical Highlights

- **Hydration Safe**: No SSR/client mismatches
- **Performance**: Smart caching reduces API calls
- **Reliability**: Continues working if some servers fail
- **Scalability**: Easy to add more servers via JSON config
- **Maintainability**: Clean TypeScript architecture

## 🚀 Production Deployment

The application is production-ready with:
- Error boundaries and fallbacks
- Proper TypeScript typing
- Performance optimizations
- Responsive design
- Accessibility features

Deploy using your preferred Next.js hosting provider (Vercel, Netlify, etc.).
# DB-DC-22.04
# DB-DC-22.04
# db-dc
