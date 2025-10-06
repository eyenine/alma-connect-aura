import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share2, Image, Video } from "lucide-react";

const Feed = () => {
  const posts = [
    {
      id: 1,
      author: "Sarah Johnson",
      batch: "Class of 2015",
      time: "2 hours ago",
      content: "Excited to announce that I've joined TechCorp as a Senior Product Manager! Grateful for all the support from the alumni network.",
      likes: 45,
      comments: 12,
    },
    {
      id: 2,
      author: "Michael Chen",
      batch: "Class of 2018",
      time: "5 hours ago",
      content: "Looking for software engineers in the Bay Area. We're hiring! DM me if interested.",
      likes: 28,
      comments: 8,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Post Composer */}
        <Card className="p-6 mb-6 shadow-md animate-fade-in">
          <div className="flex gap-4">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                YO
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea 
                placeholder="Share something with your network..."
                className="min-h-[100px] resize-none border-0 focus-visible:ring-0 p-0"
              />
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Image className="h-4 w-4 mr-2" />
                    Photo
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Video className="h-4 w-4 mr-2" />
                    Video
                  </Button>
                </div>
                <Button variant="secondary" size="sm">Post</Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Feed Posts */}
        <div className="space-y-6">
          {posts.map((post, index) => (
            <Card 
              key={post.id} 
              className="p-6 shadow-md hover:shadow-lg transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {post.author.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold">{post.author}</h3>
                      <p className="text-sm text-muted-foreground">{post.batch} · {post.time}</p>
                    </div>
                  </div>
                  <p className="mb-4 leading-relaxed">{post.content}</p>
                  
                  <div className="flex items-center gap-6 pt-4 border-t border-border">
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{post.likes}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <MessageCircle className="h-4 w-4" />
                      <span className="text-sm">{post.comments}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Share2 className="h-4 w-4" />
                      <span className="text-sm">Share</span>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feed;
