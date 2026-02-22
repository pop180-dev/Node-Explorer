import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const MinimalTextarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-xl border border-input bg-transparent px-4 py-3 text-sm transition-colors",
          "placeholder:text-muted-foreground",
          "focus-ring",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "resize-none minimal-scrollbar",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
MinimalTextarea.displayName = "MinimalTextarea";

export { MinimalTextarea };
