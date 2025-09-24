"use client";
import { Card } from "./ui/card";
import { Heart, Users, Mic } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AboutSection() {
  return (
    <section className="bg-neutral-950 text-white">
      <div className="max-w-6xl lg:max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 py-16 lg:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4 text-foreground">
            Grown from the heart of <span className="text-primary">Gainesville</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We believe every community has incredible stories waiting to be told. 
            Homegrown Podcast GNV celebrates the people, places, and passions that 
            make our city unique.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1632580254134-94c4a73dab76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBwZW9wbGUlMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzU4NzExODA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Community gathering"
              className="w-full h-80 object-cover rounded-lg"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl text-foreground">Our Mission</h3>
            <p className="text-muted-foreground">
              In a world increasingly disconnected, we&#39;re creating a space for authentic 
              conversation and genuine connection. Every episode is a deep dive into the 
              experiences, challenges, and triumphs of real people doing real work in 
              our community.
            </p>
            <p className="text-muted-foreground">
              From the coffee shop owner who&#39;s been serving the same corner for 20 years 
              to the recent graduate launching a nonprofit, we&#39;re here to amplify voices 
              that might otherwise go unheard.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 bg-card border-border/50 hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-lg">Authentic Stories</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              Real conversations with real people. No scripts, no agenda—just honest 
              dialogue about life, work, and community.
            </p>
          </Card>

          <Card className="p-6 bg-card border-border/50 hover:border-secondary/30 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-secondary/10">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <h4 className="text-lg">Community First</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              Every episode celebrates the people and places that make Gainesville 
              special. Local businesses, artists, volunteers, and changemakers.
            </p>
          </Card>

          <Card className="p-6 bg-card border-border/50 hover:border-accent/30 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-accent/10">
                <Mic className="w-6 h-6 text-accent" />
              </div>
              <h4 className="text-lg">Quality Production</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              Professional recording and thoughtful editing to ensure every story 
              is told with clarity and respect.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}