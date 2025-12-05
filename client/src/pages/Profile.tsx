import { useAuth } from "@/lib/auth";
import { MOCK_DATA } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { Settings, LogOut } from "lucide-react";

export default function Profile() {
  const { user, logout } = useAuth();
  const { posts } = MOCK_DATA;
  const [, setLocation] = useLocation();

  if (!user) {
    setLocation("/login");
    return null;
  }

  const userPosts = posts.filter(p => p.authorId === user.id);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Profile Header */}
        <div className="relative mb-20">
            {/* Banner */}
            <div className="h-48 w-full bg-gradient-to-r from-primary to-blue-900 rounded-xl overflow-hidden relative">
                 <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            </div>
            
            {/* Avatar & Info */}
            <div className="absolute -bottom-16 left-8 flex items-end gap-6">
                <div className="relative">
                    <Avatar className="w-32 h-32 border-4 border-background shadow-xl">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <Badge className="absolute bottom-2 right-2 bg-accent text-accent-foreground hover:bg-accent">
                        {user.role}
                    </Badge>
                </div>
                <div className="mb-2">
                    <h1 className="text-3xl font-serif font-bold text-foreground">{user.name}</h1>
                    <p className="text-muted-foreground">{user.email}</p>
                </div>
            </div>

            <div className="absolute top-4 right-4 flex gap-2">
                <Button variant="secondary" size="sm" className="gap-2">
                    <Settings className="h-4 w-4" /> Edit Profile
                </Button>
                <Button variant="destructive" size="sm" className="gap-2" onClick={() => logout()}>
                    <LogOut className="h-4 w-4" /> Logout
                </Button>
            </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="posts" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0 space-x-6">
                <TabsTrigger value="posts" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-2">
                    My Posts
                </TabsTrigger>
                <TabsTrigger value="testimonies" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-2">
                    Testimonies
                </TabsTrigger>
                <TabsTrigger value="rsvps" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-2">
                    Upcoming Events
                </TabsTrigger>
            </TabsList>
            
            <TabsContent value="posts" className="mt-6">
                <div className="grid gap-6">
                    {userPosts.length > 0 ? (
                        userPosts.map(post => (
                            <Card key={post.id}>
                                <CardHeader>
                                    <CardTitle>{post.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{post.content}</p>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <div className="text-center py-12 text-muted-foreground bg-muted/30 rounded-xl border border-dashed">
                            No posts yet. Share something with the community!
                        </div>
                    )}
                </div>
            </TabsContent>
            
            <TabsContent value="testimonies" className="mt-6">
                <div className="text-center py-12 text-muted-foreground bg-muted/30 rounded-xl border border-dashed">
                    No active testimonies.
                </div>
            </TabsContent>

            <TabsContent value="rsvps" className="mt-6">
                <div className="text-center py-12 text-muted-foreground bg-muted/30 rounded-xl border border-dashed">
                    You haven't RSVP'd to any upcoming events.
                </div>
            </TabsContent>
        </Tabs>

      </div>
    </div>
  );
}
