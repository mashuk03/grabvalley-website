// Central catalog of manufacturing partners for Garb Valley.
// Edit this file to add, remove, or update suppliers shown across the site.

export const suppliers = [
  {
    id: "meridian-knitwear",
    name: "Meridian Knitwear Co.",
    country: "Portugal",
    region: "Europe",
    established: 1998,
    minOrder: 300,
    leadTimeDays: 45,
    certifications: ["GOTS", "OEKO-TEX", "BSCI"],
    categories: ["Knitwear", "T-shirts", "Sweatshirts"],
    materials: ["Organic Cotton", "Recycled Cotton", "Merino Wool"],
    capabilities: ["Cut & Sew", "Custom Dyeing", "Embroidery", "Screen Printing"],
    monthlyCapacity: 80000,
    summary:
      "Family-run European knitwear specialist focused on organic and recycled fibers with strong sustainability credentials.",
  },
  {
    id: "dhaka-apparel-group",
    name: "Dhaka Apparel Group",
    country: "Bangladesh",
    region: "Asia",
    established: 2005,
    minOrder: 1000,
    leadTimeDays: 60,
    certifications: ["WRAP", "OEKO-TEX", "Sedex"],
    categories: ["Woven Shirts", "Trousers", "Denim"],
    materials: ["Cotton", "Denim", "Polyester Blends"],
    capabilities: ["Cut & Sew", "Washing & Finishing", "Laser Detailing"],
    monthlyCapacity: 500000,
    summary:
      "High-volume woven and denim producer offering competitive pricing for large buyers with full washing facilities.",
  },
  {
    id: "istanbul-textile-works",
    name: "Istanbul Textile Works",
    country: "Turkey",
    region: "Europe",
    established: 2011,
    minOrder: 500,
    leadTimeDays: 35,
    certifications: ["OEKO-TEX", "BSCI", "GRS"],
    categories: ["Activewear", "Loungewear", "Underwear"],
    materials: ["Recycled Polyester", "Modal", "Elastane Blends"],
    capabilities: ["Seamless Knitting", "Sublimation Printing", "Cut & Sew"],
    monthlyCapacity: 220000,
    summary:
      "Agile activewear and seamless specialist with fast lead times bridging European and Asian sourcing.",
  },
  {
    id: "guangzhou-fashion-mills",
    name: "Guangzhou Fashion Mills",
    country: "China",
    region: "Asia",
    established: 2001,
    minOrder: 800,
    leadTimeDays: 50,
    certifications: ["ISO 9001", "OEKO-TEX", "Sedex"],
    categories: ["Outerwear", "Jackets", "Technical Wear"],
    materials: ["Nylon", "Softshell", "Down & Synthetic Fill"],
    capabilities: ["Bonding & Welding", "Water-Repellent Finishing", "Cut & Sew"],
    monthlyCapacity: 350000,
    summary:
      "Technical outerwear manufacturer with advanced bonding and finishing for performance garments.",
  },
  {
    id: "lima-organic-collective",
    name: "Lima Organic Collective",
    country: "Peru",
    region: "Americas",
    established: 2014,
    minOrder: 250,
    leadTimeDays: 40,
    certifications: ["GOTS", "Fair Trade", "OEKO-TEX"],
    categories: ["T-shirts", "Baby & Kids", "Knitwear"],
    materials: ["Pima Cotton", "Organic Cotton", "Alpaca"],
    capabilities: ["Cut & Sew", "Natural Dyeing", "Hand Finishing"],
    monthlyCapacity: 60000,
    summary:
      "Ethical cooperative renowned for premium Pima cotton and Fair Trade production in the Americas.",
  },
  {
    id: "hanoi-garment-partners",
    name: "Hanoi Garment Partners",
    country: "Vietnam",
    region: "Asia",
    established: 2009,
    minOrder: 600,
    leadTimeDays: 45,
    certifications: ["WRAP", "OEKO-TEX", "BSCI"],
    categories: ["Woven Shirts", "Dresses", "Uniforms"],
    materials: ["Cotton", "Linen", "Viscose Blends"],
    capabilities: ["Cut & Sew", "Embroidery", "Pleating"],
    monthlyCapacity: 280000,
    summary:
      "Reliable mid-volume woven specialist with strong quality control and flexible MOQs for growing brands.",
  },
];

export const regions = [...new Set(suppliers.map((s) => s.region))].sort();
export const categories = [
  ...new Set(suppliers.flatMap((s) => s.categories)),
].sort();
export const allCertifications = [
  ...new Set(suppliers.flatMap((s) => s.certifications)),
].sort();

export function getSupplier(id) {
  return suppliers.find((s) => s.id === id);
}
