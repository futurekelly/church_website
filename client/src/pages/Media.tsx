import { MOCK_DATA } from "@/lib/mockData";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, ZoomIn } from "lucide-react";

export default function Media() {
  const { media } = MOCK_DATA;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold mb-4">Media Gallery</h1>
        <p className="text-muted-foreground">Capturing moments of grace and fellowship.</p>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
        {media.map((item) => (
          <Dialog key={item.id}>
            <DialogTrigger asChild>
              <div className="break-inside-avoid relative group cursor-pointer rounded-xl overflow-hidden mb-4">
                <img 
                  src={item.url} 
                  alt="Gallery item" 
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <Button variant="secondary" size="icon" className="rounded-full">
                    <ZoomIn className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-4xl p-0 bg-transparent border-none shadow-none">
              <div className="relative">
                <img 
                  src={item.url} 
                  alt="Gallery item full" 
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
                <Button 
                    className="absolute bottom-4 right-4 gap-2" 
                    onClick={(e) => {
                        e.stopPropagation();
                        // Mock download
                    }}
                >
                    <Download className="h-4 w-4" /> Download High-Res
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}
