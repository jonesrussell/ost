"use client";

import { useState } from "react";
import { Search, Bell, Settings, User } from "lucide-react";

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="h-12 bg-terminal-panel border-b border-terminal-border flex items-center justify-between px-4">
      {/* Left section - Logo and navigation */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-terminal-accent rounded-sm flex items-center justify-center">
            <span className="text-terminal-bg font-mono font-bold text-sm">OST</span>
          </div>
          <span className="font-mono text-terminal-text font-semibold">Terminal Social</span>
        </div>
        
        <nav className="flex space-x-1">
          <button className="px-3 py-1 text-terminal-accent bg-terminal-bg border border-terminal-accent rounded text-sm font-mono hover:bg-terminal-accent hover:text-terminal-bg transition-colors">
            Worldwide
          </button>
          <button className="px-3 py-1 text-terminal-muted hover:text-terminal-text transition-colors text-sm font-mono">
            QuickTake
          </button>
          <button className="px-3 py-1 text-terminal-muted hover:text-terminal-text transition-colors text-sm font-mono">
            Resources
          </button>
        </nav>
      </div>

      {/* Center section - Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-terminal-muted w-4 h-4" />
          <input
            type="text"
            placeholder="Search posts, users, topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-terminal-bg border border-terminal-border rounded px-10 py-2 text-terminal-text placeholder-terminal-muted focus:outline-none focus:border-terminal-accent font-mono text-sm"
          />
        </div>
      </div>

      {/* Right section - User actions */}
      <div className="flex items-center space-x-4">
        <button className="p-2 text-terminal-muted hover:text-terminal-text transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <button className="p-2 text-terminal-muted hover:text-terminal-text transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        <button className="p-2 text-terminal-muted hover:text-terminal-text transition-colors">
          <User className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
