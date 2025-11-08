import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  verified?: boolean;
}

interface ProductReviewsProps {
  reviews?: Review[];
}

export const ProductReviews = ({ reviews = [] }: ProductReviewsProps) => {
  const defaultReviews: Review[] = [
    {
      id: "1",
      author: "Sarah M.",
      rating: 5,
      date: "2 weeks ago",
      content: "Absolutely love this product! The quality is exceptional and it's exactly what I needed. Highly recommend!",
      verified: true
    },
    {
      id: "2",
      author: "Michael R.",
      rating: 5,
      date: "1 month ago",
      content: "Great purchase! Fast shipping and the product exceeded my expectations. Will definitely buy again.",
      verified: true
    },
    {
      id: "3",
      author: "Emma L.",
      rating: 4,
      date: "1 month ago",
      content: "Very satisfied with this purchase. Good quality and great value for money.",
      verified: true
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
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
