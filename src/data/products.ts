export const STORE_CONFIG = {
  brandName: "MyCarVibe",
  domain: "mycarvibe.com",
  tagline: "Same-Day Gujranwala Cantt Hand-Delivery • Zero Sizing Drama",
  whatsappNumber: "923187258758",
  shippingFee: 0,
  freeShippingAbove: 0,
  raastInfo: "Raast ID: Pending | Add later",
  cities: ["Gujranwala Cantt", "Gujranwala", "Lahore", "Sialkot", "Islamabad"],
};

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  variants: string[];
  image: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  { id: "KEY-01", name: "Leather Zipper Key Cover (Matte Black)", price: 1250, oldPrice: 1600, badge: "Cantt Pick", variants: ["Civic / City"], image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&h=600&q=80", description: "Snug cabin key protection with clean hardware." },
  { id: "KEY-02", name: "TPU Key Cover + Metal Keychain", price: 1050, oldPrice: 1400, variants: ["Corolla / Yaris"], image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&h=600&q=80", description: "Pocket-friendly key shell and alloy ring." },
  { id: "KEY-03", name: "TPU Key Cover (Silver Trim)", price: 900, oldPrice: 1200, variants: ["Swift / Alto"], image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&h=600&q=80", description: "Everyday commuter fitment with zero button lag." },
  { id: "ORG-01", name: "PU Leather Sun-Visor Tissue Case", price: 1050, oldPrice: 1450, badge: "Bundle Ready", variants: ["Black", "Beige"], image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&h=600&q=80", description: "Clips cleanly to sun visor; no loose boxes." },
  { id: "ORG-02", name: "Sun-Visor Sunglasses Holder", price: 1200, oldPrice: 1600, variants: ["Matte Black"], image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&h=600&q=80", description: "One-hand clip mount for shades." },
  { id: "ORG-03", name: "Leather Seat-Gap Filler (Pair)", price: 1850, oldPrice: 2400, variants: ["Universal Pair"], image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=600&h=600&q=80", description: "Stops phones and cards slipping between seats." },
  { id: "ORG-04", name: "Memory Foam Armrest Cushion Pad", price: 1500, oldPrice: 1950, variants: ["Black Stitch"], image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&h=600&q=80", description: "Wipe-clean comfort pad for long drives." },
  { id: "TRM-01", name: "Carbon Fiber Gear Box U-Trim", price: 2200, oldPrice: 2900, badge: "Reels Hit", variants: ["Civic X / FC"], image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=600&h=600&q=80", description: "Instant console refresh for Reels shots." },
  { id: "TRM-02", name: "Carbon Fiber Steering Trim", price: 1800, oldPrice: 2300, variants: ["Civic / Corolla"], image: "https://images.unsplash.com/photo-1611245644021-395781a7ee52?auto=format&fit=crop&w=600&h=600&q=80", description: "Sporty cabin accent with clean adhesive fit." },
  { id: "TRM-03", name: "Velvet Non-Slip Dashboard Mat", price: 1650, oldPrice: 2100, variants: ["Corolla", "Civic", "Alto"], image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&h=600&q=80", description: "Cuts glare and holds small items steady." },
  { id: "AMB-01", name: "Solar / Vent Cabin Diffuser", price: 1550, oldPrice: 2000, variants: ["Matte Black"], image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=600&h=600&q=80", description: "Subtle scent hardware for daily drives." },
  { id: "AMB-02", name: "4-in-1 Fast Charger + Fiber LED Strip", price: 2750, oldPrice: 3400, badge: "Night Vibe", variants: ["12V Kit"], image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&h=600&q=80", description: "Warm/RGB cabin glow plus fast charging." },
];
