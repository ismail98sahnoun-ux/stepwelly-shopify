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
      author: "Client vérifié",
      rating: 5,
      date: "EU35-36",
      content: "Le coussin est vraiment sympa. Maintenant, c'est l'heure de Daiso. Il semble que ce ne soit pas nécessaire.",
      verified: true
    },
    {
      id: "2",
      author: "Client vérifié",
      rating: 5,
      date: "EU39-40",
      content: "je suis très satisfaite de mes semelles , bonne épaisseur pour ne pas sentir le sol merci beaucoup",
      verified: true
    },
    {
      id: "3",
      author: "L***r",
      rating: 5,
      date: "27 mai 2025",
      content: "semelles en latex réel. Ce n'est pas la première fois que je les commande, je les recommande vivement.",
      verified: true
    },
    {
      id: "4",
      author: "U***r",
      rating: 5,
      date: "23 août 2025",
      content: "vraiment confortable, je ne peux pas dire grand chose d'autre.....",
      verified: true
    },
    {
      id: "5",
      author: "E***v",
      rating: 5,
      date: "EU43-44",
      content: "Il n'y a pas d'odeur. La couleur est magnifique. Le matériau est doux et différent de la caoutchouque ou de la mousse habituelles. Je vais en prendre plus. Je recommande d'acheter.",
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
