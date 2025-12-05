import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30 py-12 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-8">
          <span className="font-serif text-2xl font-bold text-primary">Grace Community</span>
          <p className="mt-2 text-muted-foreground">Building faith, hope, and love together.</p>
        </div>
        
        <div className="flex justify-center items-center gap-2 text-sm text-muted-foreground animate-pulse">
          <span>Made with</span>
          <span className="font-bold text-accent bg-clip-text text-transparent bg-gradient-to-r from-accent to-secondary">FutureTech</span>
          <Heart className="h-3 w-3 text-destructive fill-current" />
        </div>
        
        <div className="mt-8 text-xs text-muted-foreground/60">
          © 2024 Grace Community Church. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
