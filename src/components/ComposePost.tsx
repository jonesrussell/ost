"use client";

import { useState } from "react";
import { Send, Image, BarChart3, Hash } from "lucide-react";

interface ComposePostProps {
  onPost: (content: string) => void;
}

export function ComposePost({ onPost }: ComposePostProps) {
  const [content, setContent] = useState("");
  const [isComposing, setIsComposing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onPost(content.trim());
      setContent("");
      setIsComposing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleSubmit(e);
    }
  };

  const characterCount = content.length;
  const maxLength = 280;
  const isOverLimit = characterCount > maxLength;

  return (
    <div className="p-4 border-b border-terminal-border">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex space-x-3">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-terminal-accent rounded-full flex items-center justify-center">
              <span className="text-terminal-bg font-mono font-semibold text-sm">YO</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsComposing(true)}
              placeholder="What's happening in the markets?"
              className="w-full bg-transparent text-terminal-text placeholder-terminal-muted resize-none focus:outline-none font-mono text-sm leading-relaxed"
              rows={isComposing ? 4 : 2}
            />

            {/* Character count */}
            {isComposing && (
              <div className="flex justify-between items-center mt-2">
                <div className="flex items-center space-x-4">
                  <button
                    type="button"
                    className="p-2 text-terminal-muted hover:text-terminal-accent transition-colors"
                  >
                    <Image className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    className="p-2 text-terminal-muted hover:text-terminal-accent transition-colors"
                  >
                    <BarChart3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    className="p-2 text-terminal-muted hover:text-terminal-accent transition-colors"
                  >
                    <Hash className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <span className={`font-mono text-xs ${
                    isOverLimit ? "text-market-down" : "text-terminal-muted"
                  }`}>
                    {characterCount}/{maxLength}
                  </span>
                  <button
                    type="submit"
                    disabled={!content.trim() || isOverLimit}
                    className="px-4 py-2 bg-terminal-accent text-terminal-bg rounded font-mono text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-terminal-accent/90 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
