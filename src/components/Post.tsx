"use client";

import { useState } from "react";
import { Heart, MessageCircle, Repeat2, Share, MoreHorizontal, TrendingUp, TrendingDown } from "lucide-react";

interface PostProps {
  post: {
    id: number;
    user: {
      name: string;
      handle: string;
      avatar: string;
      verified: boolean;
    };
    content: string;
    timestamp: string;
    stats: {
      likes: number;
      retweets: number;
      replies: number;
    };
    marketData: {
      symbol: string;
      price: string;
      change: string;
      trend: "up" | "down" | "neutral";
    };
  };
}

export function Post({ post }: PostProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isRetweeted, setIsRetweeted] = useState(false);
  const [likes, setLikes] = useState(post.stats.likes);
  const [retweets, setRetweets] = useState(post.stats.retweets);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleRetweet = () => {
    setIsRetweeted(!isRetweeted);
    setRetweets(prev => isRetweeted ? prev - 1 : prev + 1);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <article className="p-4 hover:bg-terminal-panel/50 transition-colors">
      <div className="flex space-x-3">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-terminal-accent rounded-full flex items-center justify-center">
            <span className="text-terminal-bg font-mono font-semibold text-sm">
              {post.user.avatar}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="font-mono text-terminal-text font-semibold text-sm">
              {post.user.name}
            </h3>
            {post.user.verified && (
              <div className="w-4 h-4 bg-terminal-accent rounded-full flex items-center justify-center">
                <span className="text-terminal-bg text-xs">✓</span>
              </div>
            )}
            <span className="font-mono text-terminal-muted text-sm">
              {post.user.handle}
            </span>
            <span className="font-mono text-terminal-muted text-sm">·</span>
            <span className="font-mono text-terminal-muted text-sm">
              {post.timestamp}
            </span>
            <button className="ml-auto p-1 text-terminal-muted hover:text-terminal-text transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* Post Content */}
          <div className="mb-3">
            <p className="font-mono text-terminal-text text-sm leading-relaxed">
              {post.content}
            </p>
          </div>

          {/* Market Data */}
          <div className="mb-3">
            <div className="data-panel p-2 inline-block">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-terminal-text text-xs font-semibold">
                  {post.marketData.symbol}
                </span>
                <span className="font-mono text-terminal-text text-xs">
                  {post.marketData.price}
                </span>
                <div className={`flex items-center space-x-1 ${
                  post.marketData.trend === "up" ? "text-market-up" : 
                  post.marketData.trend === "down" ? "text-market-down" : 
                  "text-market-neutral"
                }`}>
                  {post.marketData.trend === "up" && <TrendingUp className="w-3 h-3" />}
                  {post.marketData.trend === "down" && <TrendingDown className="w-3 h-3" />}
                  <span className="font-mono text-xs">
                    {post.marketData.change}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between max-w-md">
            <button className="flex items-center space-x-2 text-terminal-muted hover:text-terminal-accent transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span className="font-mono text-xs">{formatNumber(post.stats.replies)}</span>
            </button>

            <button 
              onClick={handleRetweet}
              className={`flex items-center space-x-2 transition-colors ${
                isRetweeted ? "text-terminal-accent" : "text-terminal-muted hover:text-terminal-accent"
              }`}
            >
              <Repeat2 className="w-4 h-4" />
              <span className="font-mono text-xs">{formatNumber(retweets)}</span>
            </button>

            <button 
              onClick={handleLike}
              className={`flex items-center space-x-2 transition-colors ${
                isLiked ? "text-market-down" : "text-terminal-muted hover:text-market-down"
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
              <span className="font-mono text-xs">{formatNumber(likes)}</span>
            </button>

            <button className="flex items-center space-x-2 text-terminal-muted hover:text-terminal-accent transition-colors">
              <Share className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
