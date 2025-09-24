"use client";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Instagram, Twitter, Mail, Rss } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function SubscribeSection() {
  return (
    <section className="bg-neutral-950 text-white">
      <div className="max-w-6xl lg:max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 py-16 lg:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Subscribe */}
          <div>
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">
              Never miss a <span className="text-primary">story</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join our community of listeners and be the first to hear new episodes, 
              behind-the-scenes content, and updates from the Gainesville community.
            </p>

            <Card className="p-6 bg-card border-border/50 mb-8">
              <h3 className="text-lg mb-4">Subscribe to our newsletter</h3>
              <div className="flex gap-3">
                <Input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 bg-input-background border-border/50"
                />
                <Button className="bg-primary hover:bg-primary/90">
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Monthly updates, episode highlights, and community spotlights.
              </p>
            </Card>

            {/* Podcast Platforms */}
            <div className="space-y-4">
              <h4 className="text-lg text-foreground">Listen on your favorite platform</h4>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="justify-start border-border/50 hover:bg-primary/10">
                  <Rss className="w-4 h-4 mr-2" />
                  Spotify
                </Button>
                <Button variant="outline" className="justify-start border-border/50 hover:bg-primary/10">
                  <Rss className="w-4 h-4 mr-2" />
                  Apple Podcasts
                </Button>
                <Button variant="outline" className="justify-start border-border/50 hover:bg-primary/10">
                  <Rss className="w-4 h-4 mr-2" />
                  Google Podcasts
                </Button>
                <Button variant="outline" className="justify-start border-border/50 hover:bg-primary/10">
                  <Rss className="w-4 h-4 mr-2" />
                  RSS Feed
                </Button>
              </div>
            </div>
          </div>

          {/* Right side - Community & Contact */}
          <div className="space-y-8">
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1560454064-8a9e0578a7a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHYWluZXN2aWxsZSUyMEZsb3JpZGElMjBkb3dudG93bnxlbnwxfHx8fDE3NTg3MTE4MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Gainesville downtown"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              
              <Card className="p-6 bg-gradient-to-br from-secondary/10 to-primary/10 border-secondary/30">
                <h3 className="text-lg mb-3 text-foreground">Get in touch</h3>
                <p className="text-muted-foreground mb-4">
                  Have a story to share? Know someone we should interview? 
                  We&#39;d love to hear from you.
                </p>
                <Button className="w-full bg-secondary hover:bg-secondary/90">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Us
                </Button>
              </Card>
            </div>

            <Card className="p-6 bg-card border-border/50">
              <h3 className="text-lg mb-4 text-foreground">Follow our journey</h3>
              <div className="flex gap-3">
                <Button size="sm" variant="outline" className="border-border/50 hover:bg-primary/10">
                  <Instagram className="w-4 h-4 mr-2" />
                  Instagram
                </Button>
                <Button size="sm" variant="outline" className="border-border/50 hover:bg-primary/10">
                  <Twitter className="w-4 h-4 mr-2" />
                  Twitter
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Behind-the-scenes content, episode teasers, and community highlights.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}