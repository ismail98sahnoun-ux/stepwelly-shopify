import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { storefrontApiRequest, ShopifyProduct } from "@/lib/shopify";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { Loader2, ArrowLeft, Check, Package, Truck, Shield, Star } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { ProductReviews } from "@/components/ProductReviews";
import { BundleOffer } from "@/components/BundleOffer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useIsMobile } from "@/hooks/use-mobile";
import { WalkPainFree } from "@/components/WalkPainFree";
import { StepwellyDifference } from "@/components/StepwellyDifference";
import { ComparisonTable } from "@/components/ComparisonTable";
import { ExpertRecommendation } from "@/components/ExpertRecommendation";
import { UseCases } from "@/components/UseCases";
import { FootPainFreeStats } from "@/components/FootPainFreeStats";
import { Footer } from "@/components/Footer";
import { SizeGuide } from "@/components/SizeGuide";
import { SaleCTA } from "@/components/SaleCTA";
import { BlackFridayCountdown } from "@/components/BlackFridayCountdown";
import insoleMainImage from "@/assets/insole-main.png";
import insoleArchCushion from "@/assets/insole-arch-cushion.png";
import insoleAdjustable from "@/assets/insole-adjustable.png";
import insoleUniversalFit from "@/assets/insole-universal-fit.png";
import insoleFeelLight from "@/assets/insole-feel-light.png";
import insoleBeforeAfter from "@/assets/insole-before-after.png";
import archSupportComparison from "@/assets/arch-support-comparison.png";
import kitMainImage from "@/assets/kit-main.png";
import kitRollerImage from "@/assets/kit-roller.png";
import kitFootMassagerImage from "@/assets/kit-foot-massager.png";
import kitInsolesImage from "@/assets/kit-insoles.png";
import toeKitMainImage from "@/assets/toe-kit-main.png";
import toeKitCushion from "@/assets/toe-kit-cushion.png";
import toeKitInsole from "@/assets/toe-kit-insole.png";
import toeKitSeparator from "@/assets/toe-kit-separator.png";
import heelKitMainImage from "@/assets/heel-kit-main.png";
import heelKitCushion from "@/assets/heel-kit-cushion.png";
import heelKitInsole from "@/assets/heel-kit-insole.png";
import heelKitMassage from "@/assets/heel-kit-massage.png";
import massageRollerMainImage from "@/assets/massage-roller-main.png";
import massageRollerDetail from "@/assets/massage-roller-detail.png";
import massageRollerUses from "@/assets/massage-roller-uses.png";
import massageRollerScenarios from "@/assets/massage-roller-scenarios.png";
import heelCushionMainImage from "@/assets/heel-cushion-main.png";
import heelCushionHero from "@/assets/heel-cushion-hero.png";
import heelCushionUsage from "@/assets/heel-cushion-usage.png";
import heelCushionDetail from "@/assets/heel-cushion-detail.png";
import compressionSocksMainNew from "@/assets/compression-socks-main-new.png";
import compressionSocksHero from "@/assets/compression-socks-hero.png";
import compressionSocksThumb1 from "@/assets/compression-socks-thumb-1.png";
import compressionSocksThumb2 from "@/assets/compression-socks-thumb-2.png";
import compressionSocksThumb3 from "@/assets/compression-socks-thumb-3.png";
import massageInsoleMain from "@/assets/massage-insole-main.png";
import massageInsoleHero from "@/assets/massage-insole-hero.png";
import massageInsoleComparison from "@/assets/massage-insole-comparison.png";
import massageInsoleMainOrange from "@/assets/massage-insole-main-orange.png";
import heightInsolesMainImage from "@/assets/height-insoles-main.webp";
import heightInsolesHero from "@/assets/height-insoles-hero.png";
import heightInsolesStack from "@/assets/height-insoles-stack.webp";
import heightInsolesFlexible from "@/assets/height-insoles-flexible.webp";
import heightInsolesSizes from "@/assets/height-insoles-sizes.webp";
import reviewCompression1 from "@/assets/review-compression-1.png";
import reviewCompression2 from "@/assets/review-compression-2.png";
import reviewCompression3 from "@/assets/review-compression-3.png";
import reviewCompression4 from "@/assets/review-compression-4.png";
import reviewCompression5 from "@/assets/review-compression-5.png";
import reviewHeight1 from "@/assets/review-height-1.png";
import reviewHeight2 from "@/assets/review-height-2.png";
import reviewHeight3 from "@/assets/review-height-3.png";
import reviewHeight4 from "@/assets/review-height-4.png";
import reviewRoller1 from "@/assets/review-roller-1.png";
import reviewRoller2 from "@/assets/review-roller-2.png";
import reviewRoller3 from "@/assets/review-roller-3.png";
import reviewHeel1 from "@/assets/review-heel-1.png";
import reviewHeel2 from "@/assets/review-heel-2.png";
import paymentMethods from "@/assets/payment-methods.png";
import carouselVideo1 from "@/assets/carousel-video-1.mp4";
import carouselVideo2 from "@/assets/carousel-video-2.mp4";
import carouselVideo3 from "@/assets/carousel-video-3.mp4";
import carouselVideo4 from "@/assets/carousel-video-4.mp4";
import carouselImage1 from "@/assets/carousel-image-1.png";
import carouselImage2 from "@/assets/carousel-image-2.png";
import carouselImage3 from "@/assets/carousel-image-3.png";
import massageinsolex1 from "@/assets/image-insoleX1.png";
import massageinsolex2 from "@/assets/image-insoleX2.png";
import massageinsolex3 from "@/assets/image-insoleX3.png";
import videomassageinsole from "@/assets/fba8b2ed-8c2c-427f-9a48-a1b2aebc9c0d.mp4";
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
            compareAtPrice {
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
  const isMobile = useIsMobile();
  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedHeight, setSelectedHeight] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedThickness, setSelectedThickness] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [showStickyBanner, setShowStickyBanner] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const sizes =
    handle === "compression-socks" ? ["S-M", "L-XL"] : ["35-36", "37-38", "39-40", "41-42", "43-44", "45-46"];
  const heightOptions = ["1.5cm", "2.5cm", "3.5cm"];
  const insoleColorOptions = ["Orange", "Black", "Grey"];
  const socksColorOptions = ["Beige", "Black"];
  const heelCushionColorOptions = ["Beige", "Black"];
  const heelKitColorOptions = ["Beige", "Black"];
  const thicknessOptions = ["5mm", "10mm"];

  // Products that include insoles and need color selection
  const hasInsoles = ["massage-insole", "plantar-fasciitis-kit", "toe-kit", "heel-kit", "height-insoles"].includes(
    handle || "",
  );

  // Compression socks reviews
  const compressionSocksReviews = [
    {
      id: "1",
      author: "Sarah M.",
      rating: 5,
      date: "February 18, 2025",
      content: "It arrived on time and is very helpful for the feet, it helps a lot in its function, thank you.",
      verified: true,
      images: [reviewCompression1],
    },
    {
      id: "2",
      author: "Michael R.",
      rating: 5,
      date: "March 24, 2025",
      content: "Second purchase because they are excellent and fulfill their function very well.",
      verified: true,
      images: [reviewCompression2, reviewCompression3],
    },
    {
      id: "3",
      author: "Jennifer L.",
      rating: 5,
      date: "April 15, 2025",
      content:
        "As described; tight, support, light. Fast delivery. Fits perfectly to my size 40, fits well to the foot, worn all day, comfortable foot. Thanks, I recommend this product. 👌",
      verified: true,
      images: [reviewCompression4, reviewCompression5],
    },
    {
      id: "4",
      author: "David K.",
      rating: 5,
      date: "May 3, 2025",
      content: "Item as described, arrived on time.",
      verified: true,
    },
    {
      id: "5",
      author: "Emma T.",
      rating: 5,
      date: "June 7, 2025",
      content: "Excellent product",
      verified: true,
    },
  ];

  // Height insoles reviews
  const heightInsolesReviews = [
    {
      id: "1",
      author: "Marc L.",
      rating: 5,
      date: "January 15, 2025",
      content:
        "Excellent product, really comfortable, no problems with the leg, you can walk well, the seller was very good.",
      verified: true,
      images: [reviewHeight1],
    },
    {
      id: "2",
      author: "Sophie D.",
      rating: 5,
      date: "February 28, 2025",
      content: "High quality product, I ordered the wrong size so I bought a larger size",
      verified: true,
      images: [reviewHeight2],
    },
    {
      id: "3",
      author: "Julie P.",
      rating: 5,
      date: "March 19, 2025",
      content: "Just like the photo, I don't know how to attach them, they are useful for shoes.",
      verified: true,
      images: [reviewHeight3, reviewHeight4],
    },
    {
      id: "4",
      author: "Antoine B.",
      rating: 5,
      date: "April 5, 2025",
      content:
        "They arrived today, I need to try them. The package was excellent, well sealed, and they are just the right size. They can be shortened if they are too big, but for me, it's not necessary.",
      verified: true,
    },
  ];

  // Heel cushion pads reviews
  const heelCushionReviews = [
    {
      id: "1",
      author: "s***s",
      rating: 5,
      date: "May 22, 2025",
      content: "Excellent product and seller",
      verified: true,
      images: [reviewHeel1],
    },
    {
      id: "2",
      author: "J***m",
      rating: 5,
      date: "June 18, 2025",
      content: "Excellent, doesn't make you sweat",
      verified: true,
      images: [reviewHeel2],
    },
    {
      id: "3",
      author: "T***a",
      rating: 5,
      date: "July 9, 2025",
      content: "A very useful item",
      verified: true,
    },
    {
      id: "4",
      author: "P***n",
      rating: 5,
      date: "August 5, 2025",
      content: "Fits perfectly",
      verified: true,
    },
  ];

  // Massage roller reviews
  const massageRollerReviews = [
    {
      id: "1",
      author: "a***r",
      rating: 5,
      date: "June 15, 2025",
      content: "Hard roller with pointed pins. It's solid. I weigh 70 kg and I get on it without any problem.",
      verified: true,
      images: [reviewRoller1],
    },
    {
      id: "2",
      author: "M***a",
      rating: 5,
      date: "July 8, 2025",
      content:
        "Compact sized foot massager. Very comfortable and simple to use, it touches all points of the foot. It came with minor scratches on one side, which does not affect the effectiveness of the massage.",
      verified: true,
      images: [reviewRoller2],
    },
    {
      id: "3",
      author: "R***d",
      rating: 5,
      date: "August 12, 2025",
      content:
        "The foot massage roller is a durable and easy-to-use tool designed for muscle relaxation and pain relief. Perfect for yoga and plantar fascia care, it targets pressure points, improves circulation and relieves tension. Compact and lightweight, this manual plastic roller offers an effective massage experience anytime, anywhere.",
      verified: true,
      images: [reviewRoller3],
    },
    {
      id: "4",
      author: "K***n",
      rating: 5,
      date: "September 3, 2025",
      content:
        "The product arrived on time. A good massage roller. Made with high quality materials. The bumps are firm. It does its job well. It massages the soles well. I am satisfied with everything. Thank you!",
      verified: true,
    },
  ];
  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await storefrontApiRequest(PRODUCT_QUERY, {
          handle,
        });
        if (data?.data?.productByHandle) {
          const productData = {
            node: data.data.productByHandle,
          };
          setProduct(productData as ShopifyProduct);
          setSelectedVariant(data.data.productByHandle.variants.edges[0]?.node);
          // Use appropriate main image based on product handle
          let mainImage = insoleMainImage;
          let altText = "Stepwelly Massage Insole";
          if (handle === "massage-insole") {
            mainImage = massageInsoleMainOrange;
            altText = "Stepwelly Orange Massage Insole - Premium Quality";
          } else if (handle === "plantar-fasciitis-kit") {
            mainImage = kitMainImage;
            altText = "Stepwelly Complete Relief Kit - Massage Insole & Roller";
          } else if (handle === "toe-kit") {
            mainImage = toeKitMainImage;
            altText = "Stepwelly Toe Relief Kit";
          } else if (handle === "heel-kit") {
            mainImage = heelKitMainImage;
            altText = "Stepwelly Heel Relief Kit";
          } else if (handle === "heel-cushion-pads") {
            mainImage = heelCushionMainImage;
            altText = "Stepwelly Heel Cushion Pads";
          } else if (handle === "massage-roller") {
            mainImage = massageRollerMainImage;
            altText = "Stepwelly Massage Roller";
          } else if (handle === "compression-socks") {
            mainImage = compressionSocksHero;
            altText = "Stepwelly Compression Socks - Beige Ankle Support";
          } else if (handle === "height-insoles") {
            mainImage = heightInsolesHero;
            altText = "Stepwelly Height Insoles - Stack of Layers";
          }
          setSelectedImage({
            url: mainImage,
            altText,
          });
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
  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBanner(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;

    // Special validation for heel cushion pads
    if (handle === "heel-cushion-pads") {
      if (!selectedColor) {
        toast.error("Please select a color", {
          description: "Choose your preferred color before adding to cart.",
          position: "top-center",
        });
        return;
      }
      if (!selectedThickness) {
        toast.error("Please select a thickness", {
          description: "Choose your preferred thickness before adding to cart.",
          position: "top-center",
        });
        return;
      }
    } else if (!selectedSize) {
      toast.error("Please select a size", {
        description: "Choose your shoe size before adding to cart.",
        position: "top-center",
      });
      return;
    }
    if (handle === "height-insoles" && !selectedHeight) {
      toast.error("Please select a height", {
        description: "Choose your desired height boost before adding to cart.",
        position: "top-center",
      });
      return;
    }
    if ((handle === "compression-socks" || hasInsoles) && !selectedColor) {
      toast.error("Please select a color", {
        description: "Choose your preferred color before adding to cart.",
        position: "top-center",
      });
      return;
    }
    const options = [];

    // Add appropriate options based on product type
    if (handle === "heel-cushion-pads") {
      options.push({
        name: "Color",
        value: selectedColor,
      });
      options.push({
        name: "Thickness",
        value: selectedThickness,
      });
    } else {
      options.push({
        name: "Size",
        value: selectedSize,
      });
    }
    if (handle === "height-insoles" && selectedHeight) {
      options.push({
        name: "Height",
        value: selectedHeight,
      });
    }
    if ((handle === "compression-socks" || hasInsoles) && selectedColor) {
      options.push({
        name: "Color",
        value: selectedColor,
      });
    }
    let variantTitle = selectedVariant.title;
    if (handle === "heel-cushion-pads") {
      variantTitle += ` - ${selectedColor} - ${selectedThickness}`;
    } else {
      variantTitle += ` - Size ${selectedSize}`;
      if (handle === "height-insoles") {
        variantTitle += ` - ${selectedHeight}`;
      }
      if (handle === "compression-socks" || hasInsoles) {
        variantTitle += ` - ${selectedColor}`;
      }
    }
    // Add bundle info to variant title if quantity > 1
    if (selectedQuantity > 1) {
      variantTitle += ` (Bundle x${selectedQuantity})`;
    }
    const cartItem = {
      product,
      variantId: selectedVariant.id,
      variantTitle,
      price: selectedVariant.price,
      quantity: selectedQuantity,
      selectedOptions: [...(selectedVariant.selectedOptions || []), ...options],
    };
    addItem(cartItem);
    let description = selectedQuantity > 1 ? `${selectedQuantity}x ${product.node.title}` : `${product.node.title}`;
    if (handle === "heel-cushion-pads") {
      description += ` (${selectedColor}, ${selectedThickness})`;
    } else {
      description += ` (Size ${selectedSize}`;
      if (handle === "height-insoles") {
        description += `, Height ${selectedHeight}`;
      }
      if (handle === "compression-socks" || hasInsoles) {
        description += `, Color ${selectedColor}`;
      }
      description += ")";
    }
    description += selectedQuantity > 1 ? " bundle has been added to your cart." : " has been added to your cart.";
    toast.success(selectedQuantity > 1 ? "Bundle added to cart" : "Added to cart", {
      description,
      position: "bottom-center",
    });
  };
  const handleAddBundle = (quantity: number) => {
    if (!product || !selectedVariant) return;

    // Special validation for heel cushion pads
    if (handle === "heel-cushion-pads") {
      if (!selectedColor) {
        toast.error("Please select a color", {
          description: "Choose your preferred color before adding bundle to cart.",
          position: "top-center",
        });
        return;
      }
      if (!selectedThickness) {
        toast.error("Please select a thickness", {
          description: "Choose your preferred thickness before adding bundle to cart.",
          position: "top-center",
        });
        return;
      }
    } else if (!selectedSize) {
      toast.error("Please select a size", {
        description: "Choose your shoe size before adding bundle to cart.",
        position: "top-center",
      });
      return;
    }
    if (handle === "height-insoles" && !selectedHeight) {
      toast.error("Please select a height", {
        description: "Choose your desired height boost before adding bundle to cart.",
        position: "top-center",
      });
      return;
    }
    if (handle === "compression-socks" && !selectedColor) {
      toast.error("Please select a color", {
        description: "Choose your preferred color before adding bundle to cart.",
        position: "top-center",
      });
      return;
    }
    const options = [];

    // Add appropriate options based on product type
    if (handle === "heel-cushion-pads") {
      options.push({
        name: "Color",
        value: selectedColor,
      });
      options.push({
        name: "Thickness",
        value: selectedThickness,
      });
    } else {
      options.push({
        name: "Size",
        value: selectedSize,
      });
    }
    if (handle === "height-insoles" && selectedHeight) {
      options.push({
        name: "Height",
        value: selectedHeight,
      });
    }
    if (handle === "compression-socks" && selectedColor) {
      options.push({
        name: "Color",
        value: selectedColor,
      });
    }
    let variantTitle = selectedVariant.title;
    if (handle === "heel-cushion-pads") {
      variantTitle += ` - ${selectedColor} - ${selectedThickness}`;
    } else {
      variantTitle += ` - Size ${selectedSize}`;
      if (handle === "height-insoles") {
        variantTitle += ` - ${selectedHeight}`;
      } else if (handle === "compression-socks") {
        variantTitle += ` - ${selectedColor}`;
      }
    }
    variantTitle += ` (Bundle x${quantity})`;
    const cartItem = {
      product,
      variantId: selectedVariant.id,
      variantTitle,
      price: selectedVariant.price,
      quantity,
      selectedOptions: [...(selectedVariant.selectedOptions || []), ...options],
    };
    addItem(cartItem);
    let description = `${quantity}x ${product.node.title}`;
    if (handle === "heel-cushion-pads") {
      description += ` (${selectedColor}, ${selectedThickness})`;
    } else {
      description += ` (Size ${selectedSize}`;
      if (handle === "height-insoles") {
        description += `, Height ${selectedHeight}`;
      } else if (handle === "compression-socks") {
        description += `, Color ${selectedColor}`;
      }
      description += ")";
    }
    description += " bundle has been added to your cart.";
    toast.success("Bundle added to cart", {
      description,
      position: "bottom-center",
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
  // Prepend local main image to Shopify images
  let mainImageUrl = insoleMainImage;
  let mainImageAlt = "Stepwelly Massage Insole - Main";
  if (handle === "massage-insole") {
    mainImageUrl = massageInsoleHero;
    mainImageAlt = "Stepwelly Massage Insole";
  } else if (handle === "plantar-fasciitis-kit") {
    mainImageUrl = kitMainImage;
    mainImageAlt = "Stepwelly Complete Relief Kit - Massage Insole & Roller";
  } else if (handle === "heel-cushion-pads") {
    mainImageUrl = heelCushionHero;
    mainImageAlt = "Stepwelly Heel Cushion Pads";
  } else if (handle === "compression-socks") {
    mainImageUrl = compressionSocksMainNew;
    mainImageAlt = "Stepwelly Compression Socks";
  } else if (handle === "height-insoles") {
    mainImageUrl = heightInsolesHero;
    mainImageAlt = "Stepwelly Height Insoles - Stack of Layers";
  }
  const localMainImage = {
    url: mainImageUrl,
    altText: mainImageAlt,
  };
  let additionalImages;
  if (handle === "plantar-fasciitis-kit") {
    additionalImages = [
      {
        url: kitRollerImage,
        altText: "Massage Roller for Foot Relief",
      },
      {
        url: kitFootMassagerImage,
        altText: "Foot Massager Device",
      },
      {
        url: kitInsolesImage,
        altText: "Massage Insoles - Both Sides",
      },
    ];
  } else if (handle === "toe-kit") {
    additionalImages = [
      {
        url: toeKitCushion,
        altText: "Toe Cushion Pads",
      },
      {
        url: toeKitInsole,
        altText: "Massage Insole with Arch Support",
      },
      {
        url: toeKitSeparator,
        altText: "Toe Separator for Relief",
      },
    ];
  } else if (handle === "heel-kit") {
    additionalImages = [
      {
        url: heelKitCushion,
        altText: "Heel Cushion Pad",
      },
      {
        url: heelKitInsole,
        altText: "Heel Relief Insole with Massage Points",
      },
      {
        url: heelKitMassage,
        altText: "Massage Cushion for Heel Relief",
      },
    ];
  } else if (handle === "massage-roller") {
    additionalImages = [
      {
        url: massageRollerDetail,
        altText: "Massage roller detail view",
      },
      {
        url: massageRollerUses,
        altText: "Massage roller usage guide",
      },
      {
        url: massageRollerScenarios,
        altText: "Various massage scenarios",
      },
    ];
  } else if (handle === "heel-cushion-pads") {
    additionalImages = [
      {
        url: heelCushionUsage,
        altText: "How to use heel cushion pads - Step by step guide",
      },
      {
        url: heelCushionDetail,
        altText: "Heel cushion pad detail and material close-up",
      },
    ];
  } else if (handle === "compression-socks") {
    additionalImages = [
      {
        url: compressionSocksThumb1,
        altText: "Compression socks detail view with toe opening",
      },
      {
        url: compressionSocksThumb2,
        altText: "Compression socks for hiking and outdoor activities",
      },
      {
        url: compressionSocksThumb3,
        altText: "Compression socks ankle support outdoors",
      },
    ];
  } else if (handle === "height-insoles") {
    additionalImages = [
      {
        url: heightInsolesStack,
        altText: "Height insoles stacked showing multiple layers",
      },
      {
        url: heightInsolesFlexible,
        altText: "Flexible height insoles with comfortable design",
      },
      {
        url: heightInsolesSizes,
        altText: "Choose your height - Level 1, 2, and 3 boost options",
      },
    ];
  } else {
    additionalImages = [
      {
        url: insoleArchCushion,
        altText: "Arch Cushion Support",
      },
      {
        url: insoleAdjustable,
        altText: "Adjustable Insole Colors",
      },
      {
        url: insoleUniversalFit,
        altText: "Universal Fit for All Shoes",
      },
      {
        url: insoleFeelLight,
        altText: "Feel Light and Comfortable",
      },
      {
        url: insoleBeforeAfter,
        altText: "Before and After - Arch Support Alignment",
      },
    ];
  }
  const shopifyImages = node.images.edges.map((edge) => edge.node);
  const images = [localMainImage, ...additionalImages, ...shopifyImages];
  return (
    <>
      <AnnouncementBar />
      <Navigation />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Button>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4 self-start">
            {/* Desktop: Main image + thumbnails */}
            {!isMobile && (
              <>
                <div
                  className="rounded-lg overflow-hidden bg-muted"
                  style={{
                    aspectRatio: "1/1",
                  }}
                >
                  {selectedImage && (
                    <img
                      src={selectedImage.url}
                      alt={selectedImage.altText || "Product image"}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                {images.length > 1 && (
                  <div className="grid grid-cols-3 gap-4">
                    {images.slice(1, handle === "heel-cushion-pads" ? 3 : 4).map((img, idx) => (
                      <div
                        key={idx}
                        onClick={() => setSelectedImage(img)}
                        className="rounded-lg overflow-hidden bg-muted cursor-pointer hover:opacity-80 transition-opacity"
                        style={{
                          aspectRatio: "1/1",
                        }}
                      >
                        <img
                          src={img.url}
                          alt={img.altText || `Product image ${idx + 2}`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Mobile: Swipeable carousel */}
            {isMobile && (
              <Carousel className="w-full">
                <CarouselContent>
                  {images.map((img, idx) => (
                    <CarouselItem key={idx}>
                      <div
                        style={{
                          aspectRatio: "4/3",
                        }}
                        className="overflow-hidden bg-[#e96100] rounded"
                      >
                        <img
                          src={img.url}
                          alt={img.altText || `Product image ${idx + 1}`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </Carousel>
            )}

            {/* Reviews Banner */}
            {!["plantar-fasciitis-kit", "toe-kit", "heel-kit"].includes(handle || "") && (
              <div
                onClick={() => {
                  const reviewsSection = document.getElementById("reviews-section");
                  reviewsSection?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className="mt-4 cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <Card className="p-4 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20 rounded-none py-0 mx-[10px] my-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <div>
                        <p className="font-bold text-lg">5.0</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary">
                      See all reviews →
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {/* Height Insoles Description */}
            {handle === "height-insoles" ? (
              <>
                <div className="rounded-lg bg-background border p-6 space-y-4">
                  <h2 className="text-2xl font-bold text-foreground">Gain Height, Boost Confidence</h2>
                  <p className="text-muted-foreground">
                    Tired of feeling short? Want to add a few inches to your stature? Our Invisible Height Increase
                    Insoles are the discreet solution you've been looking for.
                  </p>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">Designed for Comfort and Confidence:</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>
                        <span className="font-semibold text-foreground">Effortless Height Boost:</span> Gain 1.5-3.5cm
                        of height naturally and comfortably.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Invisible Design:</span> Seamlessly integrate
                        into your shoes for a discreet boost.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Superior Comfort:</span> Crafted with premium
                        memory foam for exceptional cushioning and support.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Breathable & Odor-Resistant:</span> Keeps your
                        feet cool and dry throughout the day.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Customizable Fit:</span> Easily trim the insoles
                        to perfectly fit your shoes.
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">Experience the difference:</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>
                        <span className="font-semibold text-foreground">Increased Confidence:</span> Stand taller and
                        feel more confident in any situation.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Improved Posture:</span> Better posture can lead
                        to improved overall health and well-being.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Enhanced Comfort:</span> Enjoy all-day comfort
                        and support with our premium insoles.
                      </li>
                    </ul>
                  </div>

                  <p className="text-foreground font-semibold pt-2">
                    Don't wait any longer! Order your Height Increase Insoles today and unlock your full potential.
                  </p>
                </div>

                {/* Black Friday Countdown for Height Insoles only */}
                <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-6 text-center mt-4 shadow-lg">
                  <p className="text-white text-base font-bold mb-3">🔥 EARLY BLACK FRIDAY SALE ENDS IN</p>
                  <BlackFridayCountdown />
                </div>
              </>
            ) : handle === "compression-socks" ? (
              <div className="rounded-lg bg-background border p-6 space-y-4">
                <h2 className="text-2xl font-bold text-foreground">Is Ankle Pain Holding You Back?</h2>
                <p className="text-muted-foreground">
                  Introducing the solution to your discomfort: Our premium ankle compression sleeves, specifically
                  designed for athletes and everyday individuals alike. These sleeves provide unmatched support, pain
                  relief, and enhanced recovery.
                </p>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Targeted Compression</h3>
                  <p className="text-muted-foreground">
                    Our expertly engineered design offers optimal compression exactly where you need it most, reducing
                    swelling, inflammation, and pain.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Ultimate Comfort</h3>
                  <p className="text-muted-foreground">
                    Crafted from breathable, moisture-wicking fabric, these sleeves stay securely in place throughout
                    the day, providing comfort without irritation.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Accelerated Recovery</h3>
                  <p className="text-muted-foreground">
                    Designed to expedite the healing process from sprains, strains, and arthritis, our sleeves offer
                    essential support to speed up your recovery.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Versatility</h3>
                  <p className="text-muted-foreground">
                    Whether you're working out at the gym, hiking, or simply going about your day, these sleeves are the
                    perfect companion for any activity.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Why Choose Our Ankle Sleeves?</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>Reduce ankle swelling by up to 93%</li>
                    <li>Improve blood circulation by 91%</li>
                    <li>Experience faster recovery times</li>
                  </ul>
                </div>

                <p className="text-foreground font-semibold pt-2">
                  Ready to Feel the Difference? Take the first step towards pain-free living. Order your pair today and
                  unlock your full potential!
                </p>
              </div>
            ) : handle === "massage-roller" ? (
              <div className="rounded-lg bg-background border p-6 space-y-4">
                <h2 className="text-2xl font-bold text-foreground">Experience Relief with Every Roll</h2>
                <p className="text-muted-foreground">
                  Say goodbye to aching feet, tight calves, and post-workout soreness. Whether you're recovering after a
                  long day, finishing an intense training session, or simply taking a moment to unwind, the Stepprs™
                  Foot Massage Roller delivers targeted deep-tissue relief exactly where you need it most.
                </p>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Why You'll Love It</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>
                      <span className="font-semibold text-foreground">Deep Tissue Trigger Point Therapy</span> –
                      Relieves tension and promotes muscle recovery.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Ergonomic Arch Design</span> – Perfectly shaped to
                      fit the natural curve of your foot.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Premium Comfort & Durability</span> – Built to
                      last and easy to clean.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Compact & Portable</span> – Take it anywhere:
                      home, office, or gym.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Multi-Zone Use</span> – Ideal for feet, calves,
                      and other sore muscle areas.
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Perfect For:</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>Professionals who spend long hours on their feet</li>
                    <li>Runners, lifters, and yoga enthusiasts</li>
                    <li>Those managing plantar fasciitis or chronic foot pain</li>
                    <li>Anyone seeking fast, effective pain relief—no spa visit required</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Clinically-Inspired Comfort. Guaranteed.</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>100% Money-Back Guarantee</li>
                    <li>Total Satisfaction or Your Money Back</li>
                    <li>Trusted by athletes, trainers, and active individuals</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">Fast Relief. Real Results.</h3>
                  <p className="text-muted-foreground">
                    Your feet work hard—give them the care they deserve. With every roll, tension fades, muscles loosen,
                    and comfort returns.
                  </p>
                </div>

                <p className="text-foreground font-semibold pt-2">
                  Order now and experience the Stepprs™ difference—where science meets self-care.
                </p>
              </div>
            ) : handle === "massage-insole" ? (
              <div className="rounded-lg overflow-hidden bg-background border hidden md:block">
                <video
                  src={videomassageinsole}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            ) : handle === "plantar-fasciitis-kit" ? (
              <div className="rounded-lg bg-background border p-6 space-y-4 hidden md:block">
                <h2 className="text-2xl font-bold text-foreground">Complete Plantar Fasciitis Relief System</h2>
                <p className="text-muted-foreground">
                  Stop letting foot pain control your life. This professionally designed relief kit combines two
                  clinically-proven solutions to target plantar fasciitis from every angle—delivering fast, lasting
                  comfort you can feel from your very first step.
                </p>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">🦶 Therapeutic Massage Insole</h3>
                  <p className="text-muted-foreground">
                    Strategic pressure points stimulate circulation and provide all-day arch support, reducing
                    inflammation exactly where you need it most. Each step becomes therapeutic relief.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">💆 Deep-Tissue Massage Roller</h3>
                  <p className="text-muted-foreground">
                    Target stubborn trigger points and release tight fascia with precision-engineered massage nodes.
                    Just 5 minutes daily accelerates healing and prevents morning pain.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Why This Combination Works</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>
                      <span className="font-semibold text-foreground">24/7 Active Recovery</span> – The insole works
                      while you walk, the roller targets evening recovery.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Clinically Proven Design</span> – Based on
                      podiatrist-recommended therapy techniques.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Fast Results</span> – Most users report
                      significant relief within the first week.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Better Together</span> – Combined therapy provides
                      3x faster healing than single products.
                    </li>
                  </ul>
                </div>

                <p className="text-foreground font-semibold pt-2">
                  🎯 This is Your Complete Solution. No more limping through your day. No more morning agony. Just
                  proven, professional-grade relief that actually works.
                </p>
              </div>
            ) : handle === "toe-kit" ? (
              <div className="rounded-lg bg-background border p-6 space-y-4 hidden md:block">
                <h2 className="text-2xl font-bold text-foreground">Ultimate Toe Pain Relief & Protection Kit</h2>
                <p className="text-muted-foreground">
                  Don't let toe pain, bunions, or cramped toes ruin your day. This comprehensive 3-in-1 relief system
                  targets every source of toe discomfort—delivering instant cushioning, proper alignment, and
                  therapeutic support that transforms how your feet feel.
                </p>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Premium Massage Insole</h3>
                  <p className="text-muted-foreground">
                    Full-foot support with therapeutic pressure points that reduce toe cramping and improve natural
                    alignment. Your toes finally have the space and support they deserve.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Toes Cushion Pads (2-Pack)</h3>
                  <p className="text-muted-foreground">
                    Toe cush eliminates friction on sensitive toe areas. Perfect for bunions, corns, and pressure
                    points. Invisible under any shoe.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Why This Complete Kit?</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>
                      <span className="font-semibold text-foreground">Triple Protection</span> – Cushioning, separation,
                      and support all working together.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Works in Any Shoe</span> – From sneakers to dress
                      shoes, invisible and comfortable.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Instant Comfort</span> – Feel the difference from
                      your very first step.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Prevents Future Pain</span> – Proper alignment
                      stops problems before they start.
                    </li>
                  </ul>
                </div>

                <p className="text-foreground font-semibold pt-2">
                  Everything Your Toes Need. No more avoiding your favorite shoes. No more wincing with every step. Just
                  complete, professional-grade toe relief in one convenient kit.
                </p>
              </div>
            ) : handle === "heel-kit" ? (
              <div className="rounded-lg bg-background border p-6 space-y-4 hidden md:block">
                <h2 className="text-2xl font-bold text-foreground">Complete Heel Pain Relief System</h2>
                <p className="text-muted-foreground">
                  Heel pain doesn't have to control your life. This professionally designed 3-piece relief system
                  combines cushioning, support, and therapeutic massage to eliminate heel discomfort from every
                  angle—giving you the freedom to walk, run, and stand without pain.
                </p>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">🛡️ Premium Heel Cushion Pads</h3>
                  <p className="text-muted-foreground">
                    Medical-grade silicone absorbs shock and eliminates pressure on sensitive heel areas. Self-adhesive
                    design stays in place all day, working invisibly in any shoe.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">🦶 Heel Relief Insole with Massage Points</h3>
                  <p className="text-muted-foreground">
                    Therapeutic massage points stimulate circulation while providing targeted heel support. Every step
                    becomes part of your healing process.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">💆 Massage Cushion for Deep Relief</h3>
                  <p className="text-muted-foreground">
                    Extra cushioning layer provides deep-tissue comfort for severe heel pain. Perfect for recovery time
                    or extended standing.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">Why This Complete System Works</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>
                      <span className="font-semibold text-foreground">Triple-Action Relief</span> – Cushioning, massage,
                      and support working together for maximum healing.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">24/7 Protection</span> – Continuous relief whether
                      you're active or resting.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Proven Results</span> – 89% of users report
                      significant pain reduction within 2 weeks.
                    </li>
                    <li>
                      <span className="font-semibold text-foreground">Complete Solution</span> – Everything you need for
                      heel pain relief in one kit.
                    </li>
                  </ul>
                </div>

                <p className="text-foreground font-semibold pt-2">
                  💪 Stop Suffering, Start Healing. No more hobbling in the morning. No more avoiding activities you
                  love. Just proven, professional-grade heel relief that gets you back on your feet.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-lg bg-background border p-6 space-y-4">
                  <h2 className="text-2xl font-bold text-foreground">Say Goodbye to Heel Pain — For Good!</h2>
                  <p className="text-muted-foreground">
                    Tired of struggling with heel discomfort? Our premium heel cushion pads are the ultimate solution.
                    Designed from high-quality materials, these pads provide gentle protection, superior cushioning, and
                    long-lasting comfort. They help reduce friction, absorb pressure, and make every step feel
                    effortless.
                  </p>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">Why You'll Love Them:</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>
                        <span className="font-semibold text-foreground">Unmatched Comfort</span> – Enjoy exceptional
                        support with ultra-soft, cushioned heel pads that ease pressure throughout the day.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Universal Fit</span> – Perfect for any shoe
                        type, from sneakers and leather shoes to boots and heels.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Effortless Application</span> – The
                        self-adhesive backing allows quick and easy installation—just peel, stick, and you're ready to
                        go.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Secure Non-Slip Grip</span> – Stay confident and
                        comfortable with pads that stay firmly in place, preventing slipping or bunching.
                      </li>
                    </ul>
                  </div>

                  <p className="text-foreground font-semibold pt-2">
                    Step Into Comfort and Confidence. Don't let heel pain slow you down. Treat your feet to the comfort
                    they deserve—try our premium heel cushion pads today and feel the difference with every step.
                  </p>
                </div>

                {/* Black Friday Countdown */}
                <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-6 text-center mt-4 shadow-lg">
                  <p className="text-white text-base font-bold mb-3">🔥 EARLY BLACK FRIDAY SALE ENDS IN</p>
                  <BlackFridayCountdown />
                </div>
              </>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-2 py-0">{node.title}</h1>
              {handle === "height-insoles" ? (
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="text-3xl font-bold text-primary">€10,99</div>
                  <div className="text-2xl text-muted-foreground line-through">€18,99</div>
                  <div className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                    <span>🔥</span>
                    <span>SAVE UP TO 75%</span>
                  </div>
                </div>
              ) : handle === "compression-socks" ? (
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="text-3xl font-bold text-primary">
                    {selectedVariant?.price.currencyCode || node.priceRange.minVariantPrice.currencyCode}{" "}
                    {selectedVariant
                      ? parseFloat(selectedVariant.price.amount).toFixed(2)
                      : parseFloat(node.priceRange.minVariantPrice.amount).toFixed(2)}
                  </div>
                  <div className="text-2xl text-muted-foreground line-through">
                    {selectedVariant?.price.currencyCode || node.priceRange.minVariantPrice.currencyCode}{" "}
                    {selectedVariant
                      ? (parseFloat(selectedVariant.price.amount) * 1.5).toFixed(2)
                      : (parseFloat(node.priceRange.minVariantPrice.amount) * 1.5).toFixed(2)}
                  </div>
                  <div className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                    <span>🔥</span>
                    <span>SAVE UP TO 75%</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 flex-wrap">
                  {selectedVariant?.compareAtPrice && (
                    <div className="text-2xl text-muted-foreground line-through">
                      {selectedVariant.compareAtPrice.currencyCode}{" "}
                      {parseFloat(selectedVariant.compareAtPrice.amount).toFixed(2)}
                    </div>
                  )}
                  <div className="text-3xl font-bold text-primary">
                    {selectedVariant?.price.currencyCode || node.priceRange.minVariantPrice.currencyCode}{" "}
                    {selectedVariant
                      ? parseFloat(selectedVariant.price.amount).toFixed(2)
                      : parseFloat(node.priceRange.minVariantPrice.amount).toFixed(2)}
                  </div>
                  <div className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                    <span>🔥</span>
                    <span>SAVE UP TO 75%</span>
                  </div>
                </div>
              )}
            </div>

            {/* Description - Desktop only */}
            <p className="text-muted-foreground leading-relaxed text-lg hidden md:block">
              {node.description ||
                (handle === "toe-kit"
                  ? "Complete toe care and relief kit. Includes one massage insole and two cushion pads. Perfect for toe pain, bunions, and overall toe comfort."
                  : "This complete relief kit includes 2 products: massage insole and massage roller. Everything you need to ease foot pain and get back on your feet comfortably.")}
            </p>

            {/* Size Selector */}
            {handle !== "massage-roller" && handle !== "heel-cushion-pads" && (
              <div className="space-y-3 py-4">
                <Label className="text-base font-semibold">
                  {handle === "height-insoles"
                    ? "Select Shoe Size (EU)"
                    : handle === "compression-socks"
                      ? "Select Size"
                      : "Select Size (EU)"}
                </Label>
                <RadioGroup value={selectedSize} onValueChange={setSelectedSize}>
                  <div className={`grid ${handle === "compression-socks" ? "grid-cols-2" : "grid-cols-3"} gap-3`}>
                    {sizes.map((size) => (
                      <div key={size}>
                        <RadioGroupItem value={size} id={`size-${size}`} className="peer sr-only" />
                        <Label
                          htmlFor={`size-${size}`}
                          className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground cursor-pointer transition-all font-medium"
                        >
                          {size}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
                {handle !== "compression-socks" && (
                  <p className="text-sm text-muted-foreground">✂️ Size adjustable - cut along dotted line if needed</p>
                )}
                <SizeGuide />
              </div>
            )}

            {/* Color Selector - For Heel Cushion Pads */}
            {handle === "heel-cushion-pads" && (
              <div className="space-y-3 py-4">
                <Label className="text-base font-semibold">Select Color</Label>
                <RadioGroup value={selectedColor} onValueChange={setSelectedColor}>
                  <div className="grid grid-cols-2 gap-3">
                    {heelCushionColorOptions.map((color) => (
                      <div key={color}>
                        <RadioGroupItem value={color} id={`color-${color}`} className="peer sr-only" />
                        <Label
                          htmlFor={`color-${color}`}
                          className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground cursor-pointer transition-all font-medium"
                        >
                          <span className="text-lg font-semibold">{color}</span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Thickness Selector - For Heel Cushion Pads */}
            {handle === "heel-cushion-pads" && (
              <div className="space-y-3 py-4">
                <Label className="text-base font-semibold">Select Thickness</Label>
                <RadioGroup value={selectedThickness} onValueChange={setSelectedThickness}>
                  <div className="grid grid-cols-2 gap-3">
                    {thicknessOptions.map((thickness) => (
                      <div key={thickness}>
                        <RadioGroupItem value={thickness} id={`thickness-${thickness}`} className="peer sr-only" />
                        <Label
                          htmlFor={`thickness-${thickness}`}
                          className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground cursor-pointer transition-all font-medium"
                        >
                          <span className="text-lg font-semibold">{thickness}</span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
                <p className="text-sm text-muted-foreground">
                  Choose your preferred cushion thickness for optimal comfort
                </p>
              </div>
            )}

            {/* Color Selector - For Insole Products and Compression Socks */}
            {(hasInsoles || handle === "compression-socks") && (
              <div className="space-y-3 py-4">
                <Label className="text-base font-semibold">Select Color</Label>
                <RadioGroup value={selectedColor} onValueChange={setSelectedColor}>
                  <div className="grid grid-cols-3 gap-3">
                    {(handle === "compression-socks"
                      ? socksColorOptions
                      : hasInsoles &&
                          (handle === "plantar-fasciitis-kit" || handle === "toe-kit" || handle === "heel-kit")
                        ? heelKitColorOptions
                        : insoleColorOptions
                    ).map((color) => (
                      <div key={color}>
                        <RadioGroupItem value={color} id={`color-${color}`} className="peer sr-only" />
                        <Label
                          htmlFor={`color-${color}`}
                          className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground cursor-pointer transition-all font-medium"
                        >
                          <span className="text-lg font-semibold">{color}</span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
                <p className="text-sm text-muted-foreground">Choose your preferred color</p>
              </div>
            )}

            {/* Height Selector - Only for Height Insoles */}
            {handle === "height-insoles" && (
              <div className="space-y-3 py-4">
                <Label className="text-base font-semibold">Select Height Boost</Label>
                <RadioGroup value={selectedHeight} onValueChange={setSelectedHeight}>
                  <div className="grid grid-cols-3 gap-3">
                    {heightOptions.map((height) => (
                      <div key={height}>
                        <RadioGroupItem value={height} id={`height-${height}`} className="peer sr-only" />
                        <Label
                          htmlFor={`height-${height}`}
                          className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground cursor-pointer transition-all font-medium"
                        >
                          <span className="text-lg font-bold">{height}</span>
                          <span className="text-xs mt-1">
                            Level {height === "1.5cm" ? "1" : height === "2.5cm" ? "2" : "3"}
                          </span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
                <p className="text-sm text-muted-foreground">
                  Choose your preferred height boost for maximum comfort and confidence
                </p>
              </div>
            )}

            {/* Quantity/Bundle Selector */}
            <div className="space-y-3 py-4">
              <Label className="text-base font-semibold">Offer Ends Soon</Label>
              <RadioGroup
                value={selectedQuantity.toString()}
                onValueChange={(value) => setSelectedQuantity(parseInt(value))}
              >
                <div className="space-y-2">
                  {/* Single Item */}
                  <div className="relative">
                    <RadioGroupItem value="1" id="qty-1" className="peer sr-only" />
                    <Label
                      htmlFor="qty-1"
                      className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <Package className="w-4 h-4 text-primary" />
                        <div>
                          <p className="font-semibold">Buy 1 Pair</p>
                          <p className="text-xs text-muted-foreground">Regular Price</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">
                          {handle === "height-insoles"
                            ? "€10.99"
                            : `${node.priceRange.minVariantPrice.currencyCode} ${parseFloat(node.priceRange.minVariantPrice.amount).toFixed(2)}`}
                        </p>
                      </div>
                    </Label>
                  </div>

                  {/* Bundle Options */}
                  {[
                    {
                      qty: 2,
                      discount: 20,
                      multiplier: 0.8,
                    },
                    {
                      qty: 3,
                      discount: 30,
                      multiplier: 0.7,
                    },
                    {
                      qty: 5,
                      discount: 40,
                      multiplier: 0.6,
                    },
                  ].map(({ qty, discount, multiplier }) => {
                    const basePrice =
                      handle === "height-insoles" ? 10.99 : parseFloat(node.priceRange.minVariantPrice.amount);
                    const bundlePrice = basePrice * qty * multiplier;
                    const savings = (basePrice * qty - bundlePrice).toFixed(2);
                    const currencyCode =
                      handle === "height-insoles" ? "€" : node.priceRange.minVariantPrice.currencyCode;
                    return (
                      <div key={qty} className="relative">
                        <RadioGroupItem value={qty.toString()} id={`qty-${qty}`} className="peer sr-only" />
                        <Label
                          htmlFor={`qty-${qty}`}
                          className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <Package className="w-4 h-4 text-primary" />
                            <div>
                              <p className="font-semibold">Buy {qty} Pairs</p>
                              <p className="text-xs text-muted-foreground">
                                Save {currencyCode} {savings}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-[10px]">
                              Save {discount}%
                            </Badge>
                            <p className="text-lg font-bold text-primary">
                              {currencyCode} {bundlePrice.toFixed(2)}
                            </p>
                            <p className="text-xs line-through text-muted-foreground">
                              {currencyCode} {(basePrice * qty).toFixed(2)}
                            </p>
                          </div>
                        </Label>
                      </div>
                    );
                  })}
                </div>
              </RadioGroup>
            </div>

            <Button onClick={handleAddToCart} size="lg" className="w-full px-12">
              {selectedQuantity > 1 ? `Add ${selectedQuantity} Pairs to Cart` : "Add to Cart"} -{" "}
              {(() => {
                const basePrice =
                  handle === "height-insoles" ? 10.99 : parseFloat(node.priceRange.minVariantPrice.amount);
                const currencyCode = handle === "height-insoles" ? "€" : node.priceRange.minVariantPrice.currencyCode;
                const multipliers = {
                  1: 1,
                  2: 0.8,
                  3: 0.7,
                  5: 0.6,
                };
                const price =
                  basePrice * selectedQuantity * (multipliers[selectedQuantity as keyof typeof multipliers] || 1);
                return `${currencyCode} ${price.toFixed(2)}`;
              })()}
            </Button>

            {/* Payment Methods */}
            <div className="flex justify-center items-center mt-4 opacity-90">
              <img
                src={paymentMethods}
                alt="Accepted payment methods: American Express, Apple Pay, Google Pay, Maestro, Mastercard, Shop Pay, Visa, PayPal"
                className="h-10"
              />
            </div>

            {/* Media Gallery Carousel */}
            <div className="mt-8 relative">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-2 md:-ml-4">
                  <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/4">
                    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg border border-border">
                      <video
                        src={carouselVideo1}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/4">
                    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg border border-border">
                      <img src={carouselImage3} alt="Person holding insoles" className="w-full h-full object-cover" />
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/4">
                    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg border border-border">
                      <video
                        src={carouselVideo2}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/4">
                    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg border border-border">
                      <img
                        src={carouselImage1}
                        alt="Warehouse worker with safety gear"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/4">
                    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg border border-border">
                      <video
                        src={carouselVideo3}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/4">
                    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg border border-border">
                      <img src={carouselImage2} alt="Warehouse worker at desk" className="w-full h-full object-cover" />
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-2 md:pl-4 basis-full md:basis-1/4">
                    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg border border-border">
                      <video
                        src={carouselVideo4}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="absolute -left-3 top-1/2 -translate-y-1/2 bg-muted hover:bg-muted/80" />
                <CarouselNext className="absolute -right-3 top-1/2 -translate-y-1/2 bg-muted hover:bg-muted/80" />
              </Carousel>
            </div>

            {/* Bundle Offers Section - Now empty, keeping for structure */}
            <div className="mt-6">
              {/* Black Friday Countdown - Show for plantar-fasciitis-kit, toe-kit, and heel-kit under bundles */}
              {(handle === "plantar-fasciitis-kit" || handle === "toe-kit" || handle === "heel-kit") && (
                <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-6 text-center mt-6 shadow-lg">
                  <p className="text-white text-base font-bold mb-3">🔥 EARLY BLACK FRIDAY SALE ENDS IN</p>
                  <BlackFridayCountdown />
                </div>
              )}

              {/* Black Friday Countdown - Hide for heel-kit, plantar-fasciitis-kit, toe-kit, heel-cushion-pads, and height-insoles */}
              {handle !== "heel-kit" &&
                handle !== "plantar-fasciitis-kit" &&
                handle !== "toe-kit" &&
                handle !== "heel-cushion-pads" &&
                handle !== "height-insoles" && (
                  <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-6 text-center mt-6 shadow-lg">
                    <p className="text-white text-base font-bold mb-3">🔥 EARLY BLACK FRIDAY SALE ENDS IN</p>
                    <BlackFridayCountdown />
                  </div>
                )}

              {/* Key Features - After Black Friday Countdown */}
              <div className="space-y-3 py-4 border-y mt-6">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Premium Quality Materials</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Ergonomic Design</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Easy to Use & Clean</span>
                </div>
              </div>

              {/* Trust Badges - After Key Features */}
              <div className="grid grid-cols-3 gap-4 py-4">
                <div className="text-center">
                  <Package className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Free Shipping</p>
                </div>
                <div className="text-center">
                  <Truck className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Fast Delivery</p>
                </div>
                <div className="text-center">
                  <Shield className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">30-Day Guarantee</p>
                </div>
              </div>

              {/* Product Description Images/Text - Mobile only, shown after Black Friday Countdown */}
              {handle === "massage-insole" && (
                <div className="rounded-lg overflow-hidden bg-background border md:hidden mt-6">
                  <video
                    src={videomassageinsole}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {handle === "plantar-fasciitis-kit" && (
                <div className="rounded-lg bg-background border p-6 space-y-4 md:hidden mt-6">
                  <h2 className="text-2xl font-bold text-foreground">Complete Plantar Fasciitis Relief System</h2>
                  <p className="text-muted-foreground">
                    Stop letting foot pain control your life. This professionally designed relief kit combines two
                    clinically-proven solutions to target plantar fasciitis from every angle—delivering fast, lasting
                    comfort you can feel from your very first step.
                  </p>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">🦶 Therapeutic Massage Insole</h3>
                    <p className="text-muted-foreground">
                      Strategic pressure points stimulate circulation and provide all-day arch support, reducing
                      inflammation exactly where you need it most. Each step becomes therapeutic relief.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">💆 Deep-Tissue Massage Roller</h3>
                    <p className="text-muted-foreground">
                      Target stubborn trigger points and release tight fascia with precision-engineered massage nodes.
                      Just 5 minutes daily accelerates healing and prevents morning pain.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">Why This Combination Works</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>
                        <span className="font-semibold text-foreground">24/7 Active Recovery</span> – The insole works
                        while you walk, the roller targets evening recovery.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Clinically Proven Design</span> – Based on
                        podiatrist-recommended therapy techniques.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Fast Results</span> – Most users report
                        significant relief within the first week.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Better Together</span> – Combined therapy
                        provides 3x faster healing than single products.
                      </li>
                    </ul>
                  </div>

                  <p className="text-foreground font-semibold pt-2">
                    🎯 This is Your Complete Solution. No more limping through your day. No more morning agony. Just
                    proven, professional-grade relief that actually works.
                  </p>
                </div>
              )}

              {handle === "toe-kit" && (
                <div className="rounded-lg bg-background border p-6 space-y-4 md:hidden mt-6">
                  <h2 className="text-2xl font-bold text-foreground">Ultimate Toe Pain Relief & Protection Kit</h2>
                  <p className="text-muted-foreground">
                    Don't let toe pain, bunions, or cramped toes ruin your day. This comprehensive 3-in-1 relief system
                    targets every source of toe discomfort—delivering instant cushioning, proper alignment, and
                    therapeutic support that transforms how your feet feel.
                  </p>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">Premium Massage Insole</h3>
                    <p className="text-muted-foreground">
                      Full-foot support with therapeutic pressure points that reduce toe cramping and improve natural
                      alignment. Your toes finally have the space and support they deserve.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">Toes Cushion Pads (2-Pack)</h3>
                    <p className="text-muted-foreground">
                      Toe cush eliminates friction on sensitive toe areas. Perfect for bunions, corns, and pressure
                      points. Invisible under any shoe.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">Why This Complete Kit?</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>
                        <span className="font-semibold text-foreground">Triple Protection</span> – Cushioning,
                        separation, and support all working together.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Works in Any Shoe</span> – From sneakers to
                        dress shoes, invisible and comfortable.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Instant Comfort</span> – Feel the difference
                        from your very first step.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Prevents Future Pain</span> – Proper alignment
                        stops problems before they start.
                      </li>
                    </ul>
                  </div>

                  <p className="text-foreground font-semibold pt-2">
                    Everything Your Toes Need. No more avoiding your favorite shoes. No more wincing with every step.
                    Just complete, professional-grade toe relief in one convenient kit.
                  </p>
                </div>
              )}

              {handle === "heel-kit" && (
                <div className="rounded-lg bg-background border p-6 space-y-4 md:hidden mt-6">
                  <h2 className="text-2xl font-bold text-foreground">Complete Heel Pain Relief System</h2>
                  <p className="text-muted-foreground">
                    Heel pain doesn't have to control your life. This professionally designed 3-piece relief system
                    combines cushioning, support, and therapeutic massage to eliminate heel discomfort from every
                    angle—giving you the freedom to walk, run, and stand without pain.
                  </p>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">🛡️ Premium Heel Cushion Pads</h3>
                    <p className="text-muted-foreground">
                      Medical-grade silicone absorbs shock and eliminates pressure on sensitive heel areas.
                      Self-adhesive design stays in place all day, working invisibly in any shoe.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">🦶 Heel Relief Insole with Massage Points</h3>
                    <p className="text-muted-foreground">
                      Therapeutic massage points stimulate circulation while providing targeted heel support. Every step
                      becomes part of your healing process.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">💆 Massage Cushion for Deep Relief</h3>
                    <p className="text-muted-foreground">
                      Extra cushioning layer provides deep-tissue comfort for severe heel pain. Perfect for recovery
                      time or extended standing.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">Why This Complete System Works</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>
                        <span className="font-semibold text-foreground">Triple-Action Relief</span> – Cushioning,
                        massage, and support working together for maximum healing.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">24/7 Protection</span> – Continuous relief
                        whether you're active or resting.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Proven Results</span> – 89% of users report
                        significant pain reduction within 2 weeks.
                      </li>
                      <li>
                        <span className="font-semibold text-foreground">Complete Solution</span> – Everything you need
                        for heel pain relief in one kit.
                      </li>
                    </ul>
                  </div>

                  <p className="text-foreground font-semibold pt-2">
                    💪 Stop Suffering, Start Healing. No more hobbling in the morning. No more avoiding activities you
                    love. Just proven, professional-grade heel relief that gets you back on your feet.
                  </p>
                </div>
              )}
            </div>

            {/* Description - Mobile only, shown after bundle offers */}
            <p className="text-muted-foreground leading-relaxed text-lg md:hidden mt-6">
              {node.description ||
                (handle === "toe-kit"
                  ? "Complete toe care and relief kit. Includes one massage insole and two cushion pads. Perfect for toe pain, bunions, and overall toe comfort."
                  : "This complete relief kit includes 2 products: massage insole and massage roller. Everything you need to ease foot pain and get back on your feet comfortably.")}
            </p>
          </div>
        </div>

        {/* Massage Roller Benefits Section */}
        {handle === "massage-roller" && (
          <div className="mb-16 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-3xl font-bold text-center mb-8">How to Use Your Massage Roller</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 hover-scale bg-background/80 backdrop-blur">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 mx-auto">
                  <span className="text-3xl">1️⃣</span>
                </div>
                <h4 className="text-xl font-bold mb-3 text-center">Warm Up</h4>
                <p className="text-muted-foreground text-center">
                  Start with light pressure, rolling slowly back and forth for 30 seconds to warm up the muscles
                </p>
              </Card>

              <Card className="p-6 hover-scale bg-background/80 backdrop-blur">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 mx-auto">
                  <span className="text-3xl">2️⃣</span>
                </div>
                <h4 className="text-xl font-bold mb-3 text-center">Target Areas</h4>
                <p className="text-muted-foreground text-center">
                  Focus on tight spots by applying moderate pressure for 1-2 minutes, breathing deeply throughout
                </p>
              </Card>

              <Card className="p-6 hover-scale bg-background/80 backdrop-blur">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 mx-auto">
                  <span className="text-3xl">3️⃣</span>
                </div>
                <h4 className="text-xl font-bold mb-3 text-center">Daily Routine</h4>
                <p className="text-muted-foreground text-center">
                  Use 5-10 minutes daily for best results. Perfect after workouts, long days, or before bed
                </p>
              </Card>
            </div>

            <div className="mt-8 pt-8 border-t border-primary/20">
              <h4 className="text-2xl font-bold text-center mb-6">Perfect For</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg bg-background/60 backdrop-blur">
                  <div className="text-3xl mb-2">🏃</div>
                  <p className="font-semibold">Athletes</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-background/60 backdrop-blur">
                  <div className="text-3xl mb-2">💼</div>
                  <p className="font-semibold">Office Workers</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-background/60 backdrop-blur">
                  <div className="text-3xl mb-2">🧘</div>
                  <p className="font-semibold">Yoga Lovers</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-background/60 backdrop-blur">
                  <div className="text-3xl mb-2">👟</div>
                  <p className="font-semibold">Active Lifestyles</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Details Tabs */}
        <div className="mb-14">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-4xl mx-auto mb-8 bg-gray-200 items-stretch">
              <TabsTrigger className="flex items-center justify-center h-full px-6 py-4 text-lg" value="details">
                Details
              </TabsTrigger>
              <TabsTrigger className="flex items-center justify-center h-full px-6 py-4 text-lg" value="specifications">
                Specifications
              </TabsTrigger>
              <TabsTrigger className="flex items-center justify-center h-full px-6 py-4 text-lg" value="shipping">
                Shipping
                <br />
                Returns
              </TabsTrigger>
            </TabsList>

            {/* Reviews Banner */}
            {!["plantar-fasciitis-kit", "toe-kit", "heel-kit"].includes(handle || "") && (
              <div
                onClick={() => {
                  const reviewsSection = document.getElementById("reviews-section");
                  reviewsSection?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className="max-w-4xl mx-auto mb-8 cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <Card className="p-4 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-lg">5.0</span>
                        <span className="text-sm text-muted-foreground">
                          {handle === "compression-socks"
                            ? compressionSocksReviews.length
                            : handle === "height-insoles"
                              ? heightInsolesReviews.length
                              : handle === "massage-roller"
                                ? massageRollerReviews.length
                                : handle === "heel-cushion-pads"
                                  ? heelCushionReviews.length
                                  : 5}{" "}
                          Reviews
                        </span>
                      </div>
                    </div>
                    <span className="text-sm text-primary font-medium">View All →</span>
                  </div>
                </Card>
              </div>
            )}

            <TabsContent value="details" className="space-y-4">
              <Card className="p-6">
                <h3 className="text-2xl font-bold mb-4">Product Details</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    Experience ultimate comfort and wellness with our premium product. Carefully crafted with attention
                    to every detail, this product combines innovative design with superior functionality.
                  </p>
                  <p>
                    Perfect for daily use, it provides exceptional support and relief. Made with high-quality materials
                    that ensure durability and long-lasting performance.
                  </p>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="specifications" className="space-y-4">
              <Card className="p-6">
                <h3 className="text-2xl font-bold mb-6">Technical Specifications</h3>
                <div className="grid gap-4">
                  <div className="flex border-b pb-3">
                    <span className="font-semibold w-48">Material:</span>
                    <span className="text-muted-foreground">Premium Grade Silicone</span>
                  </div>
                  <div className="flex border-b pb-3">
                    <span className="font-semibold w-48">Dimensions:</span>
                    <span className="text-muted-foreground">10" x 6" x 2"</span>
                  </div>
                  <div className="flex border-b pb-3">
                    <span className="font-semibold w-48">Weight:</span>
                    <span className="text-muted-foreground">1.2 lbs</span>
                  </div>
                  <div className="flex border-b pb-3">
                    <span className="font-semibold w-48">Color Options:</span>
                    <span className="text-muted-foreground">Black, Orange, Grey</span>
                  </div>
                  <div className="flex border-b pb-3">
                    <span className="font-semibold w-48">Care Instructions:</span>
                    <span className="text-muted-foreground">Wipe clean with damp cloth</span>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="shipping" className="space-y-4">
              <Card className="p-6">
                <h3 className="text-2xl font-bold mb-4">Shipping Information</h3>
                <div className="space-y-3 text-muted-foreground mb-6">
                  <p>• Free standard shipping on all orders</p>
                  <p>• Expedited shipping available at checkout</p>
                  <p>• Orders typically ship within 1-2 business days</p>
                  <p>• Delivery time: 5-10 business days</p>
                </div>

                <h3 className="text-2xl font-bold mb-4 mt-8">Returns & Exchanges</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p>• 30-day money-back guarantee</p>
                  <p>• Free returns on all orders</p>
                  <p>• Items must be unused and in original packaging</p>
                  <p>• Refunds processed within 5-7 business days</p>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Product Features for Massage Insole */}
        {handle === "massage-insole" && (
          <div className="mb-16">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-orange-600/20 border-orange-500/30">
                <div className="aspect-square rounded-lg bg-orange-500/20 mb-4 flex items-center justify-center">
                  <img
                    src={massageInsoleComparison}
                    alt="Massage Insole Before and After Comparison"
                    className="w-full h-auto"
                  />{" "}
                </div>
                <h3 className="text-xl font-bold mb-2">arch support.</h3>
                <p className="text-sm text-muted-foreground">Proper arch support promotes better spine alignment.</p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-orange-600/10 to-orange-700/20 border-orange-600/30">
                <div className="aspect-square rounded-lg bg-orange-600/20 mb-4 flex items-center justify-center">
                  <img
                    src={massageinsolex2}
                    alt="Massage Insole Before and After Comparison"
                    className="w-full h-auto"
                  />{" "}
                </div>
                <h3 className="text-xl font-bold mb-2">massage.</h3>
                <p className="text-sm text-muted-foreground">
                  Massage points provide therapeutic relief with every step.
                </p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-orange-600/20 border-orange-500/30">
                <div className="aspect-square rounded-lg bg-orange-500/20 mb-4 flex items-center justify-center">
                  <img
                    src={massageinsolex1}
                    alt="Massage Insole Before and After Comparison"
                    className="w-full h-auto"
                  />{" "}
                </div>
                <h3 className="text-xl font-bold mb-2">fits any shoe.</h3>
                <p className="text-sm text-muted-foreground">Universal design fits all shoe types perfectly.</p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-orange-600/10 to-orange-700/20 border-orange-600/30">
                <div className="aspect-square rounded-lg bg-orange-600/20 mb-4 flex items-center justify-center">
                  <img
                    src={massageinsolex3}
                    alt="Massage Insole Before and After Comparison"
                    className="w-full h-auto"
                  />{" "}
                </div>
                <h3 className="text-xl font-bold mb-2">trimmable.</h3>
                <p className="text-sm text-muted-foreground">Simply cut along the dotted line with scissors.</p>
              </Card>
            </div>
          </div>
        )}
      </div>

      {/* New Sections for Massage Insole */}
      {handle === "massage-insole" && (
        <>
          <WalkPainFree />
          <StepwellyDifference />
          <ComparisonTable />
          <ExpertRecommendation />
        </>
      )}

      {/* Sale CTA Section */}
      <SaleCTA />

      {/* Reviews Section - Hide for kit products */}
      {!["plantar-fasciitis-kit", "toe-kit", "heel-kit"].includes(handle || "") && (
        <div id="reviews-section" className="max-w-7xl mx-auto px-6 pb-16">
          <ProductReviews
            reviews={
              handle === "compression-socks"
                ? compressionSocksReviews
                : handle === "height-insoles"
                  ? heightInsolesReviews
                  : handle === "massage-roller"
                    ? massageRollerReviews
                    : handle === "heel-cushion-pads"
                      ? heelCushionReviews
                      : undefined
            }
          />
        </div>
      )}

      {/* Foot Pain Free Stats - Show only for kit products */}
      {["plantar-fasciitis-kit", "toe-kit", "heel-kit"].includes(handle || "") && <FootPainFreeStats />}

      <UseCases />
      <Footer />

      {/* Sticky Size Selection Banner */}
      {showStickyBanner &&
        (handle === "heel-cushion-pads" ? !selectedColor || !selectedThickness : !selectedSize) &&
        handle !== "massage-roller" && (
          <div className="fixed bottom-0 left-0 right-0 bg-primary text-primary-foreground p-4 shadow-lg z-50 animate-in slide-in-from-bottom">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="font-bold text-lg">
                  {handle === "heel-cushion-pads"
                    ? "Select color and thickness to continue"
                    : "Select your size to continue"}
                </p>
                <p className="text-sm opacity-90">
                  {handle === "heel-cushion-pads"
                    ? "Choose options above to add to cart"
                    : "Choose a size above to add to cart"}
                </p>
              </div>
              <Button
                variant="secondary"
                size="lg"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  })
                }
              >
                {handle === "heel-cushion-pads" ? "Select Options" : "Select Size"}
              </Button>
            </div>
          </div>
        )}
    </>
  );
}
