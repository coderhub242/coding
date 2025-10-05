import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Arjun Kumar",
    class: "JEE Aspirant",
    text: "MIITJEE's test series helped me identify my weak areas and improve significantly.",
    rating: 5
  },
  {
    name: "Priya Sharma", 
    class: "NEET Student",
    text: "The AI quizzes are amazing! They adapt to my learning pace perfectly.",
    rating: 5
  },
  {
    name: "Rohit Singh",
    class: "Class 10",
    text: "Weekly tests keep me motivated and on track with my preparation.",
    rating: 5
  }
];

export const TestimonialsSection = () => {
  return (
    <div className="px-6 py-8">
      <h2 className="text-2xl font-bold text-center mb-6 text-foreground">
        What Our Students Say
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="border-border bg-card">
            <CardContent className="p-6">
              <div className="flex items-center mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-card-foreground mb-4 text-sm">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-medium text-card-foreground">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.class}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
