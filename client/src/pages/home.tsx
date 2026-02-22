import { MessageForm } from "@/components/message-form";
import { MessageList } from "@/components/message-list";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <main className="max-w-2xl mx-auto px-6 py-16 md:py-24">
        
        <motion.header 
          initial={{ opacity: 0, filter: "blur(4px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12"
        >
          <div className="h-1 w-12 bg-foreground mb-6 rounded-full" />
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-foreground">
            Board.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
            A clean, minimal space to drop your thoughts. No noise, just text.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <MessageForm />
        </motion.div>

        <div className="mt-8 border-t border-border/40 pt-8">
          <MessageList />
        </div>

      </main>
    </div>
  );
}
