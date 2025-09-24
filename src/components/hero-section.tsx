"use client";
import { Button } from "./ui/button";
import { Play, Headphones } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1628529062965-de9280a4ae39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwbWljcm9waG9uZSUyMHN0dWRpb3xlbnwxfHx8fDE3NTg2MDkzNDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Podcast microphone setup"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 to-background/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl lg:max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 py-16 lg:py-24 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Headphones className="w-4 h-4 text-primary" />
            <span className="text-primary">Local Stories, Local Voices</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent">
            Homegrown Podcast
          </h1>
          
          <div className="text-2xl md:text-3xl text-primary mb-2">
            GNV
          </div>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Authentic conversations with the people who make Gainesville special. 
            From local entrepreneurs to artists, activists to educators—discover the 
            stories that shape our community.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Play className="w-5 h-5 mr-2" />
            Listen Now
          </Button>
          <Button size="lg" variant="outline" className="border-primary/30 text-foreground hover:bg-primary/10">
            Subscribe on Spotify
          </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <span>Weekly Episodes</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-secondary"></div>
            <span>Local Focus</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent"></div>
            <span>Community Stories</span>
          </div>
        </div>
      </div>
    </section>
  );
}