export const business = {
  name: "Ambey Jwellers",
  owner: "Pawan Soni",
  hindi: "अम्बे ज्वैलर्स",
  hindiOwner: "पवन सोनी",
  phoneDisplay: "+91 83490 83658",
  phoneHref: "tel:+918349083658",
  addressLines: ["HVJ8+J2, Nai Basti, Hanuman Nagar,", "Adarsh Nagar, Satna,", "Madhya Pradesh 485005, India"],
  rating: "5.0",
};

export const whatsappLink = (message = "Namaste Ambey Jwellers, I would like to know more about your jewellery.") =>
  `https://wa.me/918349083658?text=${encodeURIComponent(message)}`;

const destination = encodeURIComponent("HVJ8+J2, Nai Basti, Hanuman Nagar, Satna, Madhya Pradesh 485005");

export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
export const mapsListing = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Ambey Jwellers Pawan Soni Satna",
)}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${destination}&z=16&output=embed`;

export const navLinks = [
  { id: "collections", label: "Collections" },
  { id: "gallery", label: "Gallery" },
  { id: "about", label: "About" },
  { id: "why-us", label: "Why Us" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export const pexels = (id: number, width = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export type Collection = {
  name: string;
  line: string;
  image: string;
  alt: string;
  wide?: boolean;
};

export const collections: Collection[] = [
  {
    name: "Bridal",
    line: "Complete sets for the day that stays forever",
    image: "images/bridalset.jpg",
    alt: "Complete Indian bridal gold jewellery set arranged on ivory silk",
    wide: true,
  },
  {
    name: "Gold",
    line: "Haar, chains and necklaces",
    image: "images/gold.jpg",
    alt: "Long intricate gold haar necklace on an ivory bust",
  },
  {
    name: "Diamond",
    line: "Brilliance, beautifully set",
    image: "images/diamond.jpg",
    alt: "Diamond necklace and drop earrings on emerald velvet",
  },
  {
    name: "Traditional",
    line: "Temple and heritage motifs",
    image: "images/traditional.jpg",
    alt: "Antique gold temple necklace with Lakshmi motif",
  },
  {
    name: "Earrings",
    line: "Jhumkas, tops and drops",
    image: "images/earrings.jpg",
    alt: "Pair of ornate gold jhumka earrings with pearls",
  },
  {
    name: "Rings",
    line: "For promises and milestones",
    image: "images/rings.jpg",
    alt: "Three gold and diamond rings on a marble block",
  },
  {
    name: "Bangles",
    line: "Carved kadas and bangles",
    image: "images/bangles.jpg",
    alt: "Stack of carved gold bangles on an emerald cushion",
  },
];

export type GalleryCategory = "Bridal" | "Necklaces" | "Earrings" | "Bangles & Rings";

export type GalleryItem = {
  id: number;
  title: string;
  category: GalleryCategory;
  ratio: string;
  position?: string;
};

export const gallery: GalleryItem[] = [
  { id: 29038003, title: "The Wedding Thali", category: "Necklaces", ratio: "aspect-[3/4]" },
  { id: 12708653, title: "The Layered Bride", category: "Bridal", ratio: "aspect-[4/5]", position: "object-[30%_center]" },
  { id: 29169307, title: "Heirloom Kada", category: "Bangles & Rings", ratio: "aspect-square" },
  { id: 2733490, title: "Chandbali Cascade", category: "Earrings", ratio: "aspect-[2/3]" },
  { id: 13595690, title: "Kundan & Emerald Choker", category: "Necklaces", ratio: "aspect-[4/3]" },
  { id: 39342597, title: "Festive Gold", category: "Necklaces", ratio: "aspect-[3/4]" },
  { id: 20626511, title: "Coin Bangles & Rings", category: "Bangles & Rings", ratio: "aspect-[4/5]" },
  { id: 39280296, title: "Temple Grace", category: "Bridal", ratio: "aspect-[2/3]" },
  { id: 12613452, title: "Bridal Chooda", category: "Bangles & Rings", ratio: "aspect-square" },
  { id: 37601639, title: "Antique Jhumka", category: "Earrings", ratio: "aspect-[3/4]" },
  { id: 32934707, title: "The Fine Haar", category: "Bridal", ratio: "aspect-[4/5]" },
  { id: 39335405, title: "Rings of Promise", category: "Bangles & Rings", ratio: "aspect-[4/3]" },
];

export type Review = { name: string; text: string };

// Add genuine customer reviews (copied from your Google listing, with permission)
// here and they will appear in the Reviews section automatically.
export const reviews: Review[] = [];
