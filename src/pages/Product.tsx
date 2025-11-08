import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { storefrontApiRequest, ShopifyProduct } from "@/lib/shopify";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { Loader2, ArrowLeft } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { ProductReviews } from "@/components/ProductReviews";

const PRODUCT_QUERY = `
  query GetProduct($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      description
      handle
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 5) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 10) {
        edges {
          node {
            id
            title
            price {
              amount
              currencyCode
            }
            availableForSale
            selectedOptions {
              name
              value
            }
          }
        }
      }
      options {
        name
        values
      }
    }
  }
`;

export default function Product() {
  const { handle } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await storefrontApiRequest(PRODUCT_QUERY, { handle });
        if (data?.data?.productByHandle) {
          const productData = { node: data.data.productByHandle };
          setProduct(productData as ShopifyProduct);
          setSelectedVariant(data.data.productByHandle.variants.edges[0]?.node);
        }
      } catch (error) {
        console.error("Error loading product:", error);
      } finally {
        setLoading(false);
      }
    };

    if (handle) {
      loadProduct();
    }
  }, [handle]);

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;

    const cartItem = {
      product,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: 1,
      selectedOptions: selectedVariant.selectedOptions || []
    };
    
    addItem(cartItem);
    toast.success("Added to cart", {
      description: `${product.node.title} has been added to your cart.`,
      position: "top-center",
    });
  };

  if (loading) {
    return (
      <>
        <AnnouncementBar />
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <AnnouncementBar />
        <Navigation />
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Button onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </>
    );
  }

  const { node } = product;
  const image = node.images.edges[0]?.node;

  return (
    <>
      <AnnouncementBar />
      <Navigation />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Button>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="rounded-lg overflow-hidden bg-muted">
            {image && (
              <img
                src={image.url}
                alt={image.altText || node.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          
          <div className="space-y-6">
            <h1 className="text-4xl font-bold">{node.title}</h1>
            
            <div className="text-3xl font-bold text-primary">
              {node.priceRange.minVariantPrice.currencyCode}{" "}
              {parseFloat(node.priceRange.minVariantPrice.amount).toFixed(2)}
            </div>
            
            {node.description && (
              <p className="text-muted-foreground leading-relaxed">
                {node.description}
              </p>
            )}
            
            <Button 
              onClick={handleAddToCart}
              size="lg"
              className="w-full md:w-auto px-12"
            >
              Add to Cart
            </Button>
          </div>
        </div>
        
        {/* Product Details Section */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <ProductReviews />
        </div>
      </div>
    </>
  );
}
