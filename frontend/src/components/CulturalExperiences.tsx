import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music, Users, Calendar, MapPin } from "lucide-react";
import { culturalExperiences } from "@/data/jharkhnadTourismData";

const CulturalExperiences = () => {
  // Use real data from jharkhand.sbs
  const experiences = culturalExperiences;

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-accent/5 to-tertiary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-tertiary">Cultural</span> Immersion
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Connect deeply with Jharkhand's tribal heritage through authentic community experiences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {experiences.map((experience) => (
            <Card key={experience.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <Badge variant="outline" className="bg-tertiary/10 text-tertiary border-tertiary/20">
                    {experience.season}
                  </Badge>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{experience.price}</div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {experience.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {experience.description}
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{experience.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4 text-secondary" />
                    <span>{experience.participants}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-tertiary" />
                    <span>{experience.location}</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Music className="w-4 h-4 text-accent" />
                    Experience Highlights
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {experience.highlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="bg-muted/50 rounded-lg px-3 py-2 text-sm text-center font-medium"
                      >
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button variant="tertiary" className="w-full">
                  Book Experience
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="hero" size="lg">
            <Music className="w-5 h-5" />
            View All Cultural Experiences
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CulturalExperiences;