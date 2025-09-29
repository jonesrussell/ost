# OST - Terminal Social

A Bloomberg terminal-inspired social media platform built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Dark Terminal Aesthetic**: Mimics the look and feel of financial trading terminals
- **Real-time Market Data**: Displays live market indicators and trending financial topics
- **Social Feed**: X-style posting with financial data integration
- **Interactive Components**: Like, retweet, and reply functionality
- **Market Sentiment**: Real-time sentiment analysis and trending topics
- **Responsive Design**: Works across desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom terminal theme
- **Icons**: Lucide React
- **UI Components**: Radix UI primitives
- **Fonts**: Inter (sans-serif) and JetBrains Mono (monospace)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Design System

The application uses a custom color palette inspired by Bloomberg terminals:

- **Background**: Deep black (`#0a0a0a`)
- **Panels**: Dark gray (`#1a1a1a`)
- **Borders**: Medium gray (`#2a2a2a`)
- **Text**: Light gray (`#e0e0e0`)
- **Accent**: Terminal green (`#00d4aa`)
- **Market Up**: Bright green (`#00ff88`)
- **Market Down**: Red (`#ff4444`)

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and terminal theme
│   ├── layout.tsx       # Root layout component
│   └── page.tsx         # Main page component
└── components/
    ├── Header.tsx       # Top navigation bar
    ├── Sidebar.tsx      # Left navigation and market data
    ├── MainFeed.tsx     # Central feed with posts
    ├── Post.tsx         # Individual post component
    ├── ComposePost.tsx  # Post creation component
    └── RightPanel.tsx   # Market indicators and news
```

## Features in Detail

### Market Data Integration
- Real-time market indicators (S&P 500, VIX, DXY, etc.)
- Cryptocurrency prices and trends
- Market sentiment analysis
- Trending financial topics

### Social Features
- Create and share posts with market data
- Like, retweet, and reply to posts
- Real-time engagement metrics
- User verification system

### Terminal Aesthetics
- Monospace fonts for data display
- Glowing effects on interactive elements
- Custom scrollbars and selection colors
- Data panel styling with gradients

## Development

The project uses hot reloading for development. Any changes to the source code will automatically refresh the browser.

## License

MIT License - feel free to use this project as a starting point for your own terminal-inspired applications.
