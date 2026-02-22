import { useState } from "react";
import { useCreateMessage } from "@/hooks/use-messages";
import { MinimalButton } from "./ui/minimal-button";
import { MinimalTextarea } from "./ui/minimal-textarea";
import { SendHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function MessageForm() {
  const [content, setContent] = useState("");
  const createMessage = useCreateMessage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    createMessage.mutate(
      { content: content.trim() },
      {
        onSuccess: () => {
          setContent("");
        },
      }
    );
  };

  const isPending = createMessage.isPending;

  return (
    <div className="mb-12">
      <form onSubmit={handleSubmit} className="relative group">
        <MinimalTextarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write something..."
          className="pr-16 bg-muted/30 group-focus-within:bg-background border-transparent group-focus-within:border-input shadow-none group-focus-within:shadow-sm transition-all duration-300 min-h-[100px]"
          disabled={isPending}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />
        
        <AnimatePresence>
          {content.trim().length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              transition={{ duration: 0.15 }}
              className="absolute bottom-3 right-3"
            >
              <MinimalButton 
                type="submit" 
                size="icon" 
                disabled={isPending}
                className="h-8 w-8 rounded-full"
              >
                {isPending ? (
                  <div className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                ) : (
                  <SendHorizontal className="h-4 w-4" />
                )}
              </MinimalButton>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
      <p className="text-xs text-muted-foreground mt-2 px-1">
        Press <kbd className="font-sans px-1 py-0.5 bg-muted rounded border border-border">Enter</kbd> to post
      </p>
    </div>
  );
}
