import { useAuth } from "@/lib/auth";
import { MOCK_DATA } from "@/lib/mockData";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Heart, MessageCircle, Share2, Plus, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  const { user } = useAuth();
  const { verse, events, posts, testimonials } = MOCK_DATA;

  return (
    <div className="space-y-12 pb-12">
      {/* Hero / Verse of the Day */}
      <section className="relative bg-primary py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-4">Verse of the Day</h2>
            <blockquote className="font-serif text-3xl md:text-5xl text-primary-foreground leading-tight mb-6">
              "{verse.verse}"
            </blockquote>
            <cite className="text-xl text-primary-foreground/80 not-italic font-medium">— {verse.reference}</cite>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Feed (Left Column) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Upcoming Events Preview */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-serif font-bold">Upcoming Events</h3>
              <Button variant="link" className="text-primary">View All</Button>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {events.slice(0, 2).map((event) => (
                <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                  <div className="h-40 overflow-hidden relative">
                    <img 
                        src={event.image} 
                        alt={event.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 text-black px-3 py-1 rounded-md text-center backdrop-blur-sm font-bold shadow-sm">
                        <div className="text-xs uppercase tracking-wider">{format(event.date, 'MMM')}</div>
                        <div className="text-xl leading-none">{format(event.date, 'd')}</div>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <h4 className="font-serif text-xl font-bold mb-2 line-clamp-1 group-hover:text-primary transition-colors">{event.title}</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{format(event.date, 'h:mm a')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>{event.location}</span>
                        </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-5 pt-0">
                    <Button className="w-full bg-secondary hover:bg-secondary/90">RSVP Now</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </section>

          {/* Posts Feed */}
          <section>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-serif font-bold">Latest Community Posts</h3>
                {user?.role === 'choir' || user?.role === 'admin' ? (
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" /> Create Post
                    </Button>
                ) : null}
            </div>

            <div className="space-y-6">
                {posts.map((post) => (
                    <Card key={post.id} className="overflow-hidden">
                        <CardHeader className="flex flex-row items-start gap-4 pb-4">
                            <Avatar>
                                <AvatarImage src={post.authorAvatar} />
                                <AvatarFallback>{post.authorName[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <p className="font-semibold text-base">{post.authorName}</p>
                                    <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                                </div>
                                <p className="text-sm text-muted-foreground">Community Leader</p>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <h4 className="font-serif text-xl font-bold">{post.title}</h4>
                            <p className="text-muted-foreground leading-relaxed">{post.content}</p>
                            {post.image && (
                                <div className="rounded-lg overflow-hidden border">
                                    <img src={post.image} alt="Post attachment" className="w-full object-cover max-h-[400px]" />
                                </div>
                            )}
                        </CardContent>
                        <CardFooter className="border-t bg-muted/20 p-3">
                            <div className="flex items-center gap-4 w-full">
                                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-red-500">
                                    <Heart className="h-4 w-4" /> {post.likes}
                                </Button>
                                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-primary">
                                    <MessageCircle className="h-4 w-4" /> {post.comments}
                                </Button>
                                <div className="flex-1" />
                                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                                    <Share2 className="h-4 w-4" /> Share
                                </Button>
                                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                                    <Download className="h-4 w-4" /> Save
                                </Button>
                            </div>
                        </CardFooter>
                    </Card>
                ))}
            </div>
            <div className="mt-8 text-center">
                <Button variant="outline" size="lg">Load More</Button>
            </div>
          </section>
        </div>

        {/* Sidebar (Right Column) */}
        <aside className="lg:col-span-4 space-y-8">
          
          {/* Testimonials Carousel */}
          <Card className="border-secondary/50 shadow-[0_0_20px_-5px_rgba(14,165,233,0.15)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-secondary shadow-[0_0_10px_#0ea5e9]"></div>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <span className="text-accent">★</span> Testimonials
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Carousel className="w-full">
                    <CarouselContent>
                        {testimonials.map((t) => (
                            <CarouselItem key={t.id}>
                                <blockquote className="italic text-muted-foreground mb-4">"{t.content}"</blockquote>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="font-bold text-primary">{t.authorName}</span>
                                    <span className="text-xs text-muted-foreground">{t.timestamp}</span>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <div className="flex justify-end gap-2 mt-4">
                        <CarouselPrevious className="static translate-y-0" />
                        <CarouselNext className="static translate-y-0" />
                    </div>
                </Carousel>
            </CardContent>
            {user && (
                <CardFooter>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20">
                        Submit Your Story
                    </Button>
                </CardFooter>
            )}
          </Card>

          {/* Children's Corner Promo */}
          <Card className="overflow-hidden border-none bg-gradient-to-br from-orange-100 to-amber-50 dark:from-orange-950 dark:to-amber-900">
            <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                <div className="p-3 bg-white rounded-full shadow-md">
                    <img src="@assets/generated_images/icon_for_children's_corner.png" alt="Kids" className="w-12 h-12 object-cover" />
                </div>
                <div>
                    <h3 className="font-serif text-xl font-bold text-orange-700 dark:text-orange-300">Children's Corner</h3>
                    <p className="text-sm text-muted-foreground mt-1">Weekly lessons and activities for our little ones.</p>
                </div>
                <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-100 dark:border-orange-700 dark:text-orange-300">
                    Visit Corner
                </Button>
            </CardContent>
          </Card>

        </aside>
      </div>
    </div>
  );
}
