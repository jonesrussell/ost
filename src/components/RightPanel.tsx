"use client";

import { useState } from "react";
import { TrendingUp, TrendingDown, Activity, Globe, Users, MessageSquare, AlertTriangle } from "lucide-react";

const globalIndicators = [
  { name: "S&P 500", value: "4,567.89", change: "-1.92%", trend: "down" },
  { name: "VIX", value: "23.45", change: "+12.71%", trend: "up" },
  { name: "DXY", value: "103.45", change: "+0.34%", trend: "up" },
  { name: "Gold", value: "$2,345", change: "+1.23%", trend: "up" },
  { name: "Oil", value: "$78.45", change: "-2.15%", trend: "down" },
  { name: "BTC", value: "$67,432", change: "+2.45%", trend: "up" },
];

const trendingTopics = [
  { topic: "#AI", posts: "12.3K", trend: "up" },
  { topic: "#Crypto", posts: "8.7K", trend: "up" },
  { topic: "#Fed", posts: "6.2K", trend: "down" },
  { topic: "#Earnings", posts: "4.9K", trend: "up" },
  { topic: "#Tech", posts: "3.8K", trend: "neutral" },
];

const newsItems = [
  {
    title: "Fed Signals Potential Rate Cut Amid Economic Uncertainty",
    source: "Reuters",
    time: "15:34",
    impact: "high"
  },
  {
    title: "AI Stocks Rally on Strong Q4 Earnings Reports",
    source: "Bloomberg",
    time: "14:22",
    impact: "medium"
  },
  {
    title: "Crypto Market Shows Signs of Recovery",
    source: "CoinDesk",
    time: "13:45",
    impact: "medium"
  },
  {
    title: "Oil Prices Drop on Inventory Build Concerns",
    source: "WSJ",
    time: "12:18",
    impact: "low"
  },
];

export function RightPanel() {
  const [activeTab, setActiveTab] = useState("indicators");

  return (
    <aside className="w-80 bg-terminal-panel border-l border-terminal-border flex flex-col">
      {/* Panel Header */}
      <div className="p-4 border-b border-terminal-border">
        <h2 className="text-terminal-text font-mono text-lg font-semibold mb-2">
          Market Terminal
        </h2>
        <div className="flex space-x-1">
          <button
            onClick={() => setActiveTab("indicators")}
            className={`px-3 py-1 text-xs font-mono rounded transition-colors ${
              activeTab === "indicators"
                ? "bg-terminal-accent text-terminal-bg"
                : "text-terminal-muted hover:text-terminal-text"
            }`}
          >
            Indicators
          </button>
          <button
            onClick={() => setActiveTab("trending")}
            className={`px-3 py-1 text-xs font-mono rounded transition-colors ${
              activeTab === "trending"
                ? "bg-terminal-accent text-terminal-bg"
                : "text-terminal-muted hover:text-terminal-text"
            }`}
          >
            Trending
          </button>
          <button
            onClick={() => setActiveTab("news")}
            className={`px-3 py-1 text-xs font-mono rounded transition-colors ${
              activeTab === "news"
                ? "bg-terminal-accent text-terminal-bg"
                : "text-terminal-muted hover:text-terminal-text"
            }`}
          >
            News
          </button>
        </div>
      </div>

      {/* Panel Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "indicators" && (
          <div className="p-4 space-y-4">
            <div className="data-panel p-3">
              <h3 className="text-terminal-text font-mono text-sm font-semibold mb-3 flex items-center">
                <Activity className="w-4 h-4 mr-2" />
                Global Indicators
              </h3>
              <div className="space-y-2">
                {globalIndicators.map((indicator) => (
                  <div key={indicator.name} className="flex justify-between items-center text-xs">
                    <span className="font-mono text-terminal-text">{indicator.name}</span>
                    <div className="text-right">
                      <div className="font-mono text-terminal-text">{indicator.value}</div>
                      <div className={`font-mono flex items-center ${
                        indicator.trend === "up" ? "text-market-up" : "text-market-down"
                      }`}>
                        {indicator.trend === "up" ? (
                          <TrendingUp className="w-3 h-3 mr-1" />
                        ) : (
                          <TrendingDown className="w-3 h-3 mr-1" />
                        )}
                        {indicator.change}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="data-panel p-3">
              <h3 className="text-terminal-text font-mono text-sm font-semibold mb-3 flex items-center">
                <Globe className="w-4 h-4 mr-2" />
                Market Sentiment
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-terminal-text">Bullish</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-terminal-border rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-market-up"></div>
                    </div>
                    <span className="font-mono text-market-up">75%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-terminal-text">Bearish</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-terminal-border rounded-full overflow-hidden">
                      <div className="w-1/4 h-full bg-market-down"></div>
                    </div>
                    <span className="font-mono text-market-down">25%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "trending" && (
          <div className="p-4 space-y-4">
            <div className="data-panel p-3">
              <h3 className="text-terminal-text font-mono text-sm font-semibold mb-3 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2" />
                Trending Topics
              </h3>
              <div className="space-y-2">
                {trendingTopics.map((item) => (
                  <div key={item.topic} className="flex justify-between items-center text-xs">
                    <span className="font-mono text-terminal-accent hover:text-terminal-text cursor-pointer">
                      {item.topic}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-terminal-text">{item.posts}</span>
                      {item.trend === "up" && <TrendingUp className="w-3 h-3 text-market-up" />}
                      {item.trend === "down" && <TrendingDown className="w-3 h-3 text-market-down" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="data-panel p-3">
              <h3 className="text-terminal-text font-mono text-sm font-semibold mb-3 flex items-center">
                <Users className="w-4 h-4 mr-2" />
                Active Users
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-terminal-text">Online Now</span>
                  <span className="font-mono text-terminal-accent">2,847</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-terminal-text">Posts Today</span>
                  <span className="font-mono text-terminal-accent">12,456</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-terminal-text">Engagement</span>
                  <span className="font-mono text-terminal-accent">+23.4%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "news" && (
          <div className="p-4 space-y-4">
            <div className="data-panel p-3">
              <h3 className="text-terminal-text font-mono text-sm font-semibold mb-3 flex items-center">
                <MessageSquare className="w-4 h-4 mr-2" />
                Breaking News
              </h3>
              <div className="space-y-3">
                {newsItems.map((item, index) => (
                  <div key={index} className="border-b border-terminal-border pb-2 last:border-b-0">
                    <div className="flex items-start space-x-2">
                      {item.impact === "high" && (
                        <AlertTriangle className="w-3 h-3 text-market-down mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-terminal-text text-xs leading-relaxed">
                          {item.title}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="font-mono text-terminal-muted text-xs">
                            {item.source}
                          </span>
                          <span className="font-mono text-terminal-muted text-xs">·</span>
                          <span className="font-mono text-terminal-muted text-xs">
                            {item.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
