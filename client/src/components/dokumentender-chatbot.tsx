import { useState } from "react";
import { ExternalLink, MessageSquare, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DokumenterderChatbotProps {
  position?: "bottom-right" | "bottom-left";
}

export function DokumenterderChatbot({ position = "bottom-left" }: DokumenterderChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const chatUrl = "https://chat.dokumentender.com";
  
  const positionClasses = position === "bottom-right" 
    ? "right-4 bottom-4" 
    : "left-4 bottom-4";

  const windowPosition = position === "bottom-right" 
    ? "right-4 bottom-20" 
    : "left-4 bottom-20";

  return (
    <>
      {/* Chat Window - Embedded iframe */}
      {isOpen && (
        <div
          className={cn(
            "fixed z-40 w-80 sm:w-96 h-[500px] bg-background border rounded-lg shadow-xl flex flex-col overflow-hidden",
            windowPosition
          )}
          data-testid="dokumentender-chatbot-window"
        >
          {/* Header */}
          <div className="p-3 bg-slate-800 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              <span className="font-semibold text-sm">Knowledge Base</span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-white hover:bg-white/20"
                onClick={() => window.open(chatUrl, "_blank")}
                data-testid="button-open-external"
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-white hover:bg-white/20"
                onClick={() => setIsOpen(false)}
                data-testid="button-close-dokumentender"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Iframe */}
          <iframe
            src={chatUrl}
            className="flex-1 w-full border-0"
            title="DokumenTender Knowledge Base"
            allow="microphone"
            data-testid="iframe-dokumentender"
          />
        </div>
      )}

      {/* Toggle Button - offset to not overlap with main chatbot */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed z-40 h-12 w-12 rounded-full shadow-lg bg-slate-800 hover:bg-slate-700",
          position === "bottom-right" ? "right-20 bottom-4" : "left-20 bottom-4",
          "hover:scale-105 transition-transform"
        )}
        data-testid="button-toggle-dokumentender"
      >
        {isOpen ? (
          <X className="h-5 w-5 text-white" />
        ) : (
          <MessageSquare className="h-5 w-5 text-white" />
        )}
      </Button>
    </>
  );
}
