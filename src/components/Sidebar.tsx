"use client";

import { useState } from "react";
import { Home, TrendingUp, Users, MessageSquare, Bookmark, Hash, Activity } from "lucide-react";

const navigationItems = [
  { icon: Home, label: "Home", active: true },
  { icon: TrendingUp, label: "Trending", active: false },
  { icon: Users, label: "Following", active: false },
  { icon: MessageSquare, label: "Messages", active: false },
  { icon: Bookmark, label: "Bookmarks", active: false },
  { icon: Hash, label: "Topics", active: false },
  { icon: Activity, label: "Analytics", active: false },
];

const marketData = [
  { symbol: "SPX", price: "4,567.89", change: "+1.23%", trend: "up" },
  { symbol: "BTC", price: "$67,432", change: "+2.45%", trend: "up" },
  { symbol: "ETH", price: "$3,234", change: "-0.87%", trend: "down" },
  { symbol: "AAPL", price: "$189.45", change: "+0.34%", trend: "up" },
];

export function Sidebar() {
  const [activeItem, setActiveItem] = useState("Home");

  return (
    <aside className="w-64 bg-terminal-panel border-r border-terminal-border flex flex-col">
      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;
          
          return (
            <button
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded text-left transition-colors ${
                isActive
                  ? "bg-terminal-accent text-terminal-bg"
                  : "text-terminal-muted hover:text-terminal-text hover:bg-terminal-bg"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-mono text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Market Data Panel */}
      <div className="flex-1 p-4">
        <div className="data-panel p-3">
          <h3 className="text-terminal-text font-mono text-sm font-semibold mb-3 flex items-center">
            <TrendingUp className="w-4 h-4 mr-2" />
            Market Overview
          </h3>
          <div className="space-y-2">
            {marketData.map((item) => (
              <div key={item.symbol} className="flex justify-between items-center text-xs">
                <span className="font-mono text-terminal-text">{item.symbol}</span>
                <div className="text-right">
                  <div className="font-mono text-terminal-text">{item.price}</div>
                  <div className={`font-mono ${
                    item.trend === "up" ? "text-market-up" : "text-market-down"
                  }`}>
                    {item.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Topics */}
        <div className="data-panel p-3 mt-4">
          <h3 className="text-terminal-text font-mono text-sm font-semibold mb-3 flex items-center">
            <Hash className="w-4 h-4 mr-2" />
            Trending
          </h3>
          <div className="space-y-2">
            {[
              "#AI",
              "#Crypto",
              "#Tech",
              "#Markets",
              "#Innovation"
            ].map((topic) => (
              <div key={topic} className="flex justify-between items-center text-xs">
                <span className="font-mono text-terminal-accent hover:text-terminal-text cursor-pointer">
                  {topic}
                </span>
                <span className="text-terminal-muted">2.3k</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
