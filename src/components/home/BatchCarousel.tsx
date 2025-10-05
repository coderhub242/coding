import { Card, CardContent } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/ui/skeleton-loader";
import { Users, Clock, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEnrollment } from "@/contexts/EnrollmentContext";
import { useBatches } from "@/hooks/useApi";

// MIITJEE Featured Batches
const featuredBatches = [
  {
    id: 1,
    title: "EXCELLER",
    description: "Pre-Nurture & Career Foundation Class 7th to 10th Board| NTSE | KVPY & OLYMPIAD Foundation For students Studying in class 7th & 8th",
    image: "https://miitjeedeoghar.org/wp-content/uploads/2023/08/exceller.jpg",
    duration: "1&2 Year",
    students: "500+",
    subjects: ["Science", "Mathematics"],
    price: "Contact Us",
    tag: "Popular"
  },
  {
    id: 2,
    title: "PRODIGY",
    description: "Pre-Nurture & Career Foundation Class 7th to 10th Board| NTSE | KVPY & OLYMPIAD Foundation For students Studying in class 9th & 10th",
    image: "https://miitjeedeoghar.org/wp-content/uploads/2023/08/prodigy.jpg",
    duration: "1 Year",
    students: "300+",
    subjects: ["Science", "Mathematics"],
    price: "Contact Us",
    tag: "Trending"
  },
  {
    id: 3,
    title: "Foundation Course",
    description: "Strong foundation for Classes 9th & 10th",
    image: "https://miitjeedeoghar.org/wp-content/uploads/2023/08/PMTSynch.jpg",
    duration: "1 Year",
    students: "200+",
    subjects: ["Mathematics", "Science"],
    price: "Contact Us",
    tag: "Foundation"
  }
];

export const BatchCarousel = () => {
  const navigate = useNavigate();
  const { openEnrollment } = useEnrollment();
  
  // Fetch real data from API
  const { data: batchesData = [], isLoading: batchesLoading } = useBatches();

  // Use real data if available, otherwise fall back to static data
  const featuredBatches = batchesData.length > 0 
    ? batchesData.slice(0, 3).map(batch => ({
        id: batch.id,
        title: batch.name,
        description: batch.description || 'No description available',
        image: batch.batch_image_url || "https://miitjeedeoghar.org/wp-content/uploads/2023/08/exceller.jpg",
        duration: batch.duration_months ? `${batch.duration_months} months` : '1 Year',
        students: `${batch.total_seats || 500}+`,
        subjects: ["Science", "Mathematics"], // Could be derived from batch features
        price: batch.fees ? `₹${batch.fees}` : 'Contact Us',
        tag: batch.status === 'ongoing' ? 'Active' : 'Popular'
      }))
    : [
        // Fallback static data with sample indicators
        {
          id: 'sample-1',
          title: "Sample EXCELLER Batch",
          description: "This is sample data - real batches will appear here when added by admin",
          image: "https://miitjeedeoghar.org/wp-content/uploads/2023/08/exceller.jpg",
          duration: "1 Year",
          students: "500+",
          subjects: ["Science", "Mathematics"],
          price: "Contact Us",
          tag: "Sample"
        }
      ];

  return (
    <section className="px-6 py-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Featured Batches</h2>
          <TouchButton
            variant="ghost"
            size="sm"
            onClick={() => navigate("/batches")}
            className="text-primary"
          >
            View All
          </TouchButton>
        </div>
        
        {/* Horizontal Scroll Container */}
        {batchesLoading ? (
          <div className="flex gap-4 overflow-x-auto pb-4">
            <SkeletonLoader />
            <SkeletonLoader />
            <SkeletonLoader />
          </div>
        ) : featuredBatches.length > 0 ? (
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
            {featuredBatches.map((batch) => (
              <Card
                key={batch.id}
                className="flex-shrink-0 w-80 snap-start shadow-card hover:shadow-elegant transition-shadow"
              >
                <CardContent className="p-0">
                  {/* Batch Image */}
                  <div className="relative">
                    <img
                      src={batch.image}
                      alt={batch.title}
                      className="w-full h-32 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">
                      {batch.tag}
                    </Badge>
                    {typeof batch.id === 'string' && batch.id.includes('sample') && (
                      <Badge className="absolute top-2 left-2 bg-orange-500 text-white text-xs">
                        Sample
                      </Badge>
                    )}
                  </div>
                  
                  {/* Batch Details */}
                  <div className="p-4 space-y-3">
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg text-foreground">
                        {batch.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {batch.description}
                      </p>
                    </div>
                    
                    {/* Batch Info */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {batch.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {batch.students}
                      </div>
                    </div>
                    
                    {/* Subjects */}
                    <div className="flex flex-wrap gap-1">
                      {batch.subjects.map((subject) => (
                        <Badge
                          key={subject}
                          variant="secondary"
                          className="text-xs"
                        >
                          {subject}
                        </Badge>
                      ))}
                    </div>
                    
                    {/* Price & CTA */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-lg font-bold text-primary">
                        {batch.price}
                      </span>
                      <TouchButton
                        size="sm"
                        onClick={() => openEnrollment({
                          type: 'batch',
                          id: batch.id,
                          title: batch.title,
                          price: batch.price
                        })}
                        className="bg-primary hover:bg-primary/90"
                      >
                        Enroll Now
                      </TouchButton>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <BookOpen className="h-12 w-12 mx-auto mb-3" />
            <p>No batches available at the moment</p>
          </div>
        )}
      </div>
    </section>
  );
};