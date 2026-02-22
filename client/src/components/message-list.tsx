import { useMessages } from "@/hooks/use-messages";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";
import { MessageSquareDashed } from "lucide-react";

export function MessageList() {
  const { data: messages, isLoading, error } = useMessages();

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse flex flex-col gap-2">
            <div className="h-4 w-1/4 bg-muted rounded"></div>
            <div className="h-16 w-full bg-muted/50 rounded-lg"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12 text-center text-destructive">
        <p>Failed to load messages. Please try again later.</p>
      </div>
    );
  }

  if (!messages || messages.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-24 flex flex-col items-center justify-center text-center px-4"
      >
        <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center mb-4">
          <MessageSquareDashed className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">No messages yet</h3>
        <p className="text-sm text-muted-foreground max-w-[250px]">
          Be the first to start the conversation by typing a message above.
        </p>
      </motion.div>
    );
  }

  // Sort messages newest first assuming ID or createdAt indicates order
  const sortedMessages = [...messages].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="space-y-8 relative">
      {/* Subtle timeline line connecting messages */}
      <div className="absolute left-4 top-2 bottom-2 w-px bg-border/50 hidden md:block" />

      {sortedMessages.map((msg, index) => {
        // Ensure date parsing is safe
        const dateObj = new Date(msg.createdAt);
        const timeAgo = isNaN(dateObj.getTime()) 
          ? "Unknown time" 
          : formatDistanceToNow(dateObj, { addSuffix: true });

        return (
          <motion.article
            key={msg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="group relative md:pl-10"
          >
            {/* Timeline node */}
            <div className="absolute left-[13px] top-1.5 h-1.5 w-1.5 rounded-full bg-border group-hover:bg-primary transition-colors hidden md:block" />
            
            <header className="flex items-center mb-1.5">
              <time className="text-xs font-medium text-muted-foreground tracking-wide uppercase">
                {timeAgo}
              </time>
            </header>
            
            <div className="text-foreground leading-relaxed whitespace-pre-wrap font-sans text-[15px]">
              {msg.content}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
