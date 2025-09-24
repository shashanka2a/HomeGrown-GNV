"use client";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-white">
      <div className="max-w-6xl lg:max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 py-16 lg:py-24 border-t border-border/30">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg mb-4 text-primary">Homegrown Podcast GNV</h3>
            <p className="text-sm text-muted-foreground">
              Celebrating the stories, voices, and spirit of Gainesville through 
              authentic conversation and community connection.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4 text-foreground">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                All Episodes
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                About Us
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Contact
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Submit a Story
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="mb-4 text-foreground">Community</h4>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Local Partners
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Sponsor the Show
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Newsletter Archive
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Press Kit
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-primary" />
            <span>in Gainesville, Florida</span>
          </div>
          
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}