import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { emergencyContacts } from "@/data/jharkhnadTourismData";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Heart
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">JharkhandTourism.AI</h3>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">
              Explore 24 districts of natural landscapes, spiritual sanctuaries, 
              art & culture, and more.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:bg-white/10">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-white/10">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-white/10">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-white/10">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Tourism Types */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Tourism Types</h4>
            <div className="space-y-3">
              <a href="#" className="block text-primary-foreground/80 hover:text-white transition-colors">
                Nature & Wildlife
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-white transition-colors">
                Historical & Heritage
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-white transition-colors">
                Religious & Spiritual
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-white transition-colors">
                Adventure & Trekking
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-white transition-colors">
                Cultural & Tribal
              </a>
            </div>
          </div>

          {/* Popular Districts */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Popular Districts</h4>
            <div className="space-y-3">
              <a href="#" className="block text-primary-foreground/80 hover:text-white transition-colors">
                Ranchi
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-white transition-colors">
                Deoghar
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-white transition-colors">
                East Singhbhum
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-white transition-colors">
                Hazaribagh
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-white transition-colors">
                Dhanbad
              </a>
            </div>
          </div>

          {/* Emergency Helplines */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Emergency & Tourism Helplines</h4>
            <div className="space-y-3">
              {emergencyContacts.map((contact, index) => (
                <div key={index} className="flex items-center gap-3 text-primary-foreground/80">
                  <Phone className="w-4 h-4" />
                  <a 
                    href={`tel:${contact.number}`} 
                    className="text-sm hover:text-white transition-colors"
                    title={contact.title}
                  >
                    {contact.title}: {contact.number}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="bg-white/20 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-primary-foreground/80 text-sm">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-400 fill-current" />
            <span>for Jharkhand's tribal communities</span>
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span>© 2024 JharkhandTourism.AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;