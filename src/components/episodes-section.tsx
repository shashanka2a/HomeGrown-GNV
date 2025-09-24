"use client";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Play, Clock, Calendar } from "lucide-react";

export function EpisodesSection() {
  const episodes = [
    {
      id: 1,
      title: "Building Community Through Coffee",
      guest: "Maria Rodriguez, Café Luna Owner",
      description: "A conversation about creating gathering spaces, supporting local farmers, and the role of coffee in bringing people together.",
      duration: "42 min",
      date: "January 15, 2025",
      featured: true
    },
    {
      id: 2,
      title: "Art as Activism in Gainesville",
      guest: "Jordan Williams, Mural Artist",
      description: "Exploring how public art shapes community identity and gives voice to underrepresented perspectives.",
      duration: "38 min",
      date: "January 8, 2025",
      featured: false
    },
    {
      id: 3,
      title: "From Student to Startup Founder",
      guest: "Alex Chen, TechForGood CEO",
      description: "The journey from university project to successful social impact startup right here in Gainesville.",
      duration: "45 min",
      date: "January 1, 2025",
      featured: false
    },
    {
      id: 4,
      title: "Preserving Gainesville's Musical Heritage",
      guest: "Sam Thompson, Historian & Musician",
      description: "Diving deep into the rich musical history of Gainesville and efforts to preserve and celebrate local music culture.",
      duration: "51 min",
      date: "December 25, 2024",
      featured: false
    }
  ];

  return (
    <section className="bg-neutral-950 text-white">
      <div className="max-w-6xl lg:max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 py-16 lg:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4 text-foreground">
            Recent <span className="text-primary">Episodes</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dive into conversations that matter. Each episode brings you closer 
            to the heart of our community.
          </p>
        </div>

        <div className="space-y-6">
          {episodes.map((episode, index) => (
            <Card 
              key={episode.id} 
              className={`p-6 transition-all hover:shadow-lg ${
                episode.featured 
                  ? 'bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/30' 
                  : 'bg-card border-border/50 hover:border-primary/20'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {episode.featured && (
                      <span className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-full">
                        Latest Episode
                      </span>
                    )}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {episode.date}
                    </div>
                  </div>
                  
                  <h3 className={`text-xl mb-2 ${episode.featured ? 'text-primary' : 'text-foreground'}`}>
                    {episode.title}
                  </h3>
                  
                  <p className="text-secondary mb-3">
                    with {episode.guest}
                  </p>
                  
                  <p className="text-muted-foreground mb-4">
                    {episode.description}
                  </p>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {episode.duration}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    size="sm" 
                    className={episode.featured ? 'bg-primary hover:bg-primary/90' : 'bg-secondary hover:bg-secondary/90'}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Play Episode
                  </Button>
                  <Button size="sm" variant="outline" className="border-border/50">
                    Show Notes
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-primary/30 text-foreground hover:bg-primary/10">
            View All Episodes
          </Button>
        </div>
      </div>
    </section>
  );
}