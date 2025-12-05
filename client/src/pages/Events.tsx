import { MOCK_DATA } from "@/lib/mockData";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Calendar as CalendarIcon, MapPin, Clock, Users } from "lucide-react";

export default function Events() {
  const { events } = MOCK_DATA;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-serif font-bold mb-4">Upcoming Gatherings</h1>
        <p className="text-muted-foreground text-lg">Join us as we grow together in faith and community.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <Card key={event.id} className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-all duration-300 group">
            <div className="h-48 overflow-hidden relative">
              <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <CardContent className="flex-1 p-6">
              <div className="flex items-center gap-2 text-secondary font-bold text-sm mb-3">
                <CalendarIcon className="h-4 w-4" />
                {format(event.date, 'MMMM d, yyyy')}
              </div>
              <h3 className="text-2xl font-serif font-bold mb-3 group-hover:text-primary transition-colors">{event.title}</h3>
              <p className="text-muted-foreground mb-6 line-clamp-2">{event.description}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {format(event.date, 'h:mm a')}
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {event.location}
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {event.attendees} attending
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-6 pt-0 mt-auto">
              <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                RSVP to Event
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
