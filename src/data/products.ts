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
  { id: "KEY-01", name: "Leather Zipper Key Cover (Matte Black)", price: 1250, oldPrice: 1600, badge: "Cantt Pick", variants: ["Civic / City"], image: "https://placehold.co/600x600/0f172a/ffffff?text=KEY-01", description: "Snug cabin key protection with clean hardware." },
  { id: "KEY-02", name: "TPU Key Cover + Metal Keychain", price: 1050, oldPrice: 1400, variants: ["Corolla / Yaris"], image: "https://placehold.co/600x600/111827/ffffff?text=KEY-02", description: "Pocket-friendly key shell and alloy ring." },
  { id: "KEY-03", name: "TPU Key Cover (Silver Trim)", price: 900, oldPrice: 1200, variants: ["Swift / Alto"], image: "https://placehold.co/600x600/1f2937/ffffff?text=KEY-03", description: "Everyday commuter fitment with zero button lag." },
  { id: "ORG-01", name: "PU Leather Sun-Visor Tissue Case", price: 1050, oldPrice: 1450, badge: "Bundle Ready", variants: ["Black", "Beige"], image: "https://placehold.co/600x600/18181b/ffffff?text=ORG-01", description: "Clips cleanly to sun visor; no loose boxes." },
  { id: "ORG-02", name: "Sun-Visor Sunglasses Holder", price: 1200, oldPrice: 1600, variants: ["Matte Black"], image: "https://placehold.co/600x600/27272a/ffffff?text=ORG-02", description: "One-hand clip mount for shades." },
  { id: "ORG-03", name: "Leather Seat-Gap Filler (Pair)", price: 1850, oldPrice: 2400, variants: ["Universal Pair"], image: "https://placehold.co/600x600/09090b/ffffff?text=ORG-03", description: "Stops phones and cards slipping between seats." },
  { id: "ORG-04", name: "Memory Foam Armrest Cushion Pad", price: 1500, oldPrice: 1950, variants: ["Black Stitch"], image: "https://placehold.co/600x600/262626/ffffff?text=ORG-04", description: "Wipe-clean comfort pad for long drives." },
  { id: "TRM-01", name: "Carbon Fiber Gear Box U-Trim", price: 2200, oldPrice: 2900, badge: "Reels Hit", variants: ["Civic X / FC"], image: "https://placehold.co/600x600/171717/ffffff?text=TRM-01", description: "Instant console refresh for Reels shots." },
  { id: "TRM-02", name: "Carbon Fiber Steering Trim", price: 1800, oldPrice: 2300, variants: ["Civic / Corolla"], image: "https://placehold.co/600x600/202020/ffffff?text=TRM-02", description: "Sporty cabin accent with clean adhesive fit." },
  { id: "TRM-03", name: "Velvet Non-Slip Dashboard Mat", price: 1650, oldPrice: 2100, variants: ["Corolla", "Civic", "Alto"], image: "https://placehold.co/600x600/1e293b/ffffff?text=TRM-03", description: "Cuts glare and holds small items steady." },
  { id: "AMB-01", name: "Solar / Vent Cabin Diffuser", price: 1550, oldPrice: 2000, variants: ["Matte Black"], image: "https://placehold.co/600x600/0f172a/ffffff?text=AMB-01", description: "Subtle scent hardware for daily drives." },
  { id: "AMB-02", name: "4-in-1 Fast Charger + Fiber LED Strip", price: 2750, oldPrice: 3400, badge: "Night Vibe", variants: ["12V Kit"], image: "https://placehold.co/600x600/020617/ffffff?text=AMB-02", description: "Warm/RGB cabin glow plus fast charging." },
];
