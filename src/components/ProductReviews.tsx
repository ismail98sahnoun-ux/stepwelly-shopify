import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import review1 from "@/assets/review-1.png";
import review2 from "@/assets/review-2.png";
import review3 from "@/assets/review-3.png";
import review4 from "@/assets/review-4.png";
import review5 from "@/assets/review-5.png";
import review6 from "@/assets/review-6.png";
import review7 from "@/assets/review-7.png";
import review8 from "@/assets/review-8.png";

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  verified?: boolean;
  images?: (string | { url: string; altText?: string })[];
}

interface ProductReviewsProps {
  reviews?: Review[];
}

export const ProductReviews = ({ reviews = [] }: ProductReviewsProps) => {
  const defaultReviews: Review[] = [
    {
      id: "1",
      author: "Verified Customer",
      rating: 5,
      date: "EU35-36",
      content: "The cushion is really nice. Now, it's time for Daiso. It seems that it's not necessary.",
      verified: true,
      images: [review1, review2]
    },
    {
      id: "2",
      author: "Verified Customer",
      rating: 5,
      date: "EU39-40",
      content: "I am very satisfied with my insoles, good thickness to not feel the ground thank you very much",
      verified: true,
      images: [review3, review4]
    },
    {
      id: "3",
      author: "L***r",
      rating: 5,
      date: "May 27, 2025",
      content: "Real latex insoles. This is not the first time I order them, I highly recommend them.",
      verified: true,
      images: [review5]
    },
    {
      id: "4",
      author: "U***r",
      rating: 5,
      date: "August 23, 2025",
      content: "Really comfortable, I can't say much else.....",
      verified: true,
      images: [review6]
    },
    {
      id: "5",
      author: "E***v",
      rating: 5,
      date: "EU43-44",
      content: "There is no smell. The color is beautiful. The material is soft and different from the usual rubber or foam. I will take more. I recommend buying.",
      verified: true,
      images: [review7, review8]
    }
  ];

  const displayReviews = reviews.length > 0 ? reviews : defaultReviews;
  const averageRating = displayReviews.reduce((acc, review) => acc + review.rating, 0) / displayReviews.length;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold">Customer Reviews</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.round(averageRating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-lg font-semibold">{averageRating.toFixed(1)}</span>
          </div>
          <span className="text-muted-foreground">
            Based on {displayReviews.length} reviews
          </span>
        </div>
      </div>

      <div className="grid gap-6">
        {displayReviews.map((review) => (
          <Card key={review.id} className="p-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {review.author.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{review.author}</p>
                      {review.verified && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                          Verified Purchase
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-foreground leading-relaxed">{review.content}</p>
              
              {review.images && review.images.length > 0 && (
                <div className="flex gap-2 flex-wrap mt-4">
                  {review.images.map((img, idx) => {
                    const imageSrc = typeof img === 'string' ? img : img.url;
                    const imageAlt = typeof img === 'string' ? `Review image ${idx + 1}` : img.altText || `Review image ${idx + 1}`;
                    return (
                      <Dialog key={idx}>
                        <DialogTrigger asChild>
                          <div className="w-24 h-24 rounded-lg overflow-hidden border cursor-pointer hover:opacity-80 transition-opacity">
                            <img src={imageSrc} alt={imageAlt} className="w-full h-full object-cover" />
                          </div>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl">
                          <img src={imageSrc} alt={imageAlt} className="w-full h-auto" />
                        </DialogContent>
                      </Dialog>
                    );
                  })}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
