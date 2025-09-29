"use client";

import { useState } from "react";
import { Post } from "./Post";
import { ComposePost } from "./ComposePost";
import { Heart, MessageCircle, Repeat2, Share, MoreHorizontal } from "lucide-react";

// Mock data for posts
const mockPosts = [
  {
    id: 1,
    user: {
      name: "Alex Chen",
      handle: "@alexchen",
      avatar: "AC",
      verified: true,
    },
    content: "Just deployed our new AI trading algorithm. The backtesting results are incredible - 23.7% annual returns with 0.8 Sharpe ratio. The market is about to get interesting. #AI #Trading #FinTech",
    timestamp: "2m",
    stats: {
      likes: 1247,
      retweets: 89,
      replies: 23,
    },
    marketData: {
      symbol: "AI",
      price: "$45.67",
      change: "+12.34%",
      trend: "up"
    }
  },
  {
    id: 2,
    user: {
      name: "Sarah Kim",
      handle: "@sarahkim",
      avatar: "SK",
      verified: false,
    },
    content: "The correlation between social sentiment and crypto prices is becoming more pronounced. Our sentiment analysis model is showing 87% accuracy in predicting 24h price movements. #Crypto #SentimentAnalysis",
    timestamp: "15m",
    stats: {
      likes: 892,
      retweets: 156,
      replies: 67,
    },
    marketData: {
      symbol: "BTC",
      price: "$67,432",
      change: "+2.45%",
      trend: "up"
    }
  },
  {
    id: 3,
    user: {
      name: "Marcus Johnson",
      handle: "@marcusj",
      avatar: "MJ",
      verified: true,
    },
    content: "Fed's latest policy decision is creating interesting arbitrage opportunities in the bond market. The yield curve inversion is more pronounced than expected. Time to rebalance the portfolio.",
    timestamp: "1h",
    stats: {
      likes: 2341,
      retweets: 445,
      replies: 123,
    },
    marketData: {
      symbol: "10Y",
      price: "4.23%",
      change: "-0.15%",
      trend: "down"
    }
  },
  {
    id: 4,
    user: {
      name: "Elena Rodriguez",
      handle: "@elenar",
      avatar: "ER",
      verified: false,
    },
    content: "Quantum computing is finally reaching the point where it can solve real-world optimization problems. Our quantum portfolio optimization algorithm is showing 15% better risk-adjusted returns.",
    timestamp: "3h",
    stats: {
      likes: 1567,
      retweets: 234,
      replies: 89,
    },
    marketData: {
      symbol: "QC",
      price: "$12.34",
      change: "+8.76%",
      trend: "up"
    }
  }
];

export function MainFeed() {
  const [posts, setPosts] = useState(mockPosts);

  const handleNewPost = (content: string) => {
    const newPost = {
      id: posts.length + 1,
      user: {
        name: "You",
        handle: "@you",
        avatar: "YO",
        verified: false,
      },
      content,
      timestamp: "now",
      stats: {
        likes: 0,
        retweets: 0,
        replies: 0,
      },
      marketData: {
        symbol: "NEW",
        price: "$0.00",
        change: "+0.00%",
        trend: "neutral" as const
      }
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <main className="flex-1 bg-terminal-bg border-r border-terminal-border overflow-y-auto">
      {/* Feed Header */}
      <div className="sticky top-0 bg-terminal-bg border-b border-terminal-border p-4">
        <h1 className="text-terminal-text font-mono text-lg font-semibold">Global Feed</h1>
        <p className="text-terminal-muted text-sm font-mono">Real-time market insights and analysis</p>
      </div>

      {/* Compose Post */}
      <div className="border-b border-terminal-border">
        <ComposePost onPost={handleNewPost} />
      </div>

      {/* Posts Feed */}
      <div className="divide-y divide-terminal-border">
        {posts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>

      {/* Load More */}
      <div className="p-4 text-center">
        <button className="text-terminal-accent hover:text-terminal-text transition-colors font-mono text-sm">
          Load more posts...
        </button>
      </div>
    </main>
  );
}
