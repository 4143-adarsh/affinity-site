// ============================================================
// Aaffinity Sports Infra — All Site Content (sourced from PDF & Images via Unsplash)
// ============================================================

import type {
  NavItem, Service, Product, ProductCategory,
  Project, Client, Certification, Stat, ContactInfo
} from "@/types";

// ─── Navigation ────────────────────────────────────────────
export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About", href: "/about",
    children: [
      { label: "Company Overview", href: "/about#overview" },
      { label: "Mission & Vision", href: "/about#mission-vision" },
      { label: "Why Choose Us", href: "/about#why-us" },
    ],
  },
  {
    label: "Services", href: "/services",
    children: [
      { label: "Sports Infra Construction", href: "/services/sports-infra-construction" },
      { label: "Design & Consultation", href: "/services/design-consultation" },
      { label: "Turnkey Projects", href: "/services/turnkey-projects" },
      { label: "Maintenance & AMC", href: "/services/maintenance-amc" },
      { label: "Sports Infra Audit", href: "/services/sports-infra-audit" },
      { label: "Surface Resurfacing", href: "/services/surface-resurfacing" },
    ],
  },
  {
    label: "Products", href: "/products",
    children: [
      { label: "Basketball Equipment", href: "/products/basketball-equipment" },
      { label: "Outdoor Gym Equipment", href: "/products/outdoor-gym-equipment" },
      { label: "Sports Flooring", href: "/products/sports-flooring" },
      { label: "Goal Posts", href: "/products/goal-posts" },
      { label: "Children's Play Equipment", href: "/products/childrens-play-equipment" },
      { label: "Volleyball Equipment", href: "/products/volleyball-equipment" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Clients", href: "/clients" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];

// ─── Company Info ───────────────────────────────────────────
export const companyInfo = {
  name: "Aaffinity Sports Infra",
  tagline: "India's Most Trusted Sports Infrastructure Company",
  shortDescription:
    "Leading sports exporter and manufacturer of basketball poles, fitness equipment, goal posts, and sports flooring — serving Bihar, Jharkhand, and pan-India.",
  description:
    "Aaffinity Sports Infra is a leading Sports Exporter and Manufacturer Company with a wide range of Basketball Poles (Fixed & Moveable), Fitness Equipment Outdoor GYM, Table Tennis Tables and all types of Goal Posts including Badminton, Tennis, Volleyball, Football, and Hockey. We are ISO 9001:2015 certified, led by well-experienced teammates committed to providing the best quality products to our esteemed clients across the nation.",
  established: "2015",
  iso: "ISO 9001:2015",
  regions: ["Bihar", "Jharkhand", "Pan-India"],
};

// ─── Stats ─────────────────────────────────────────────────
export const stats: Stat[] = [
  { label: "Projects Completed", value: "500", suffix: "+" },
  { label: "States Served", value: "18", suffix: "+" },
  { label: "Happy Clients", value: "300", suffix: "+" },
  { label: "Years of Experience", value: "10", suffix: "+" },
];

// ─── Services ──────────────────────────────────────────────
export const services: Service[] = [
  {
    id: "sic",
    slug: "sports-infra-construction",
    title: "Sports Infra Construction",
    shortDescription: "End-to-end construction of world-class sports facilities.",
    description:
      "We design and build top-class sports infrastructure from ground up — football courts, tennis courts, basketball courts, badminton courts, squash courts, padel courts, cricket pitches, and athletic tracks. We ensure every facility meets international standards.",
    icon: "🏗️",
    image: "/pdf-images/img_p5_x273.png",
    features: [
      "Football & Futsal Courts",
      "Tennis Courts (Clay, Acrylic, Grass)",
      "Basketball Courts",
      "Badminton Courts (Synthetic & Wooden)",
      "Squash Courts",
      "Padel Courts",
      "Cricket Pitches",
      "Athletic Running Tracks",
    ],
  },
  {
    id: "dc",
    slug: "design-consultation",
    title: "Design & Consultation",
    shortDescription: "Expert sports facility design, survey and consultation services.",
    description:
      "Our expert team provides end-to-end design and consultation for sports infrastructure projects — from site survey to architectural planning, material selection to project feasibility analysis. We ensure every project is optimized for performance and longevity.",
    icon: "📐",
    image: "/pdf-images/img_p6_x316.png",
    features: [
      "Site Survey & Feasibility Analysis",
      "Architectural Design & Planning",
      "Material & Surface Specification",
      "Compliance & Standards Advisory",
      "Budget Estimation & Planning",
      "3D Visualization",
    ],
  },
  {
    id: "tp",
    slug: "turnkey-projects",
    title: "Turnkey Sports Projects",
    shortDescription: "Complete turnkey sports infrastructure development from concept to completion.",
    description:
      "We offer complete end-to-end turnkey sports infrastructure development solutions. From initial concept and design to final handover, we manage every aspect of the project — saving you time, money, and effort.",
    icon: "🔑",
    image: "/pdf-images/img_p7_11.png",
    features: [
      "Single-point responsibility",
      "On-time project delivery",
      "Budget-controlled execution",
      "Quality assurance at every stage",
      "Post-handover support",
      "Government & institutional projects",
    ],
  },
  {
    id: "ma",
    slug: "maintenance-amc",
    title: "Maintenance & AMC",
    shortDescription: "Annual maintenance contracts and proactive sports facility upkeep.",
    description:
      "We offer comprehensive Repair, Maintenance & AMC (Annual Maintenance Contract) services to keep your sports infrastructure in peak condition. Our trained technicians ensure maximum uptime and extended facility lifespan.",
    icon: "🔧",
    image: "/pdf-images/img_p7_14.png",
    features: [
      "Scheduled preventive maintenance",
      "Emergency repair services",
      "Surface cleaning & treatment",
      "Equipment inspection & servicing",
      "Annual Maintenance Contracts (AMC)",
      "Spare parts supply",
    ],
  },
  {
    id: "sia",
    slug: "sports-infra-audit",
    title: "Sports Infra Audit",
    shortDescription: "Professional audit of sports facilities for safety and compliance.",
    description:
      "Our comprehensive sports infrastructure audit service evaluates existing facilities against safety, performance, and compliance standards. We provide detailed reports with actionable recommendations to upgrade your sports infrastructure.",
    icon: "📋",
    image: "/pdf-images/img_p8_8.png",
    features: [
      "Safety compliance audit",
      "Playing surface assessment",
      "Equipment condition check",
      "Drainage & lighting audit",
      "Detailed audit report with recommendations",
      "Follow-up remediation support",
    ],
  },
  {
    id: "sr",
    slug: "surface-resurfacing",
    title: "Sports Surface Repair & Resurfacing",
    shortDescription: "Expert repair and resurfacing of all types of sports surfaces.",
    description:
      "We provide specialized repair and resurfacing solutions for EPDM, acrylic, wooden, artificial grass, and synthetic sports surfaces. Our solutions restore surfaces to original condition, extending facility life and improving player safety.",
    icon: "🎨",
    image: "/pdf-images/img_p8_9.png",
    features: [
      "EPDM rubber flooring repair",
      "Acrylic surface resurfacing",
      "Wooden floor sanding & refinishing",
      "Artificial grass replacement",
      "Crack & damage repair",
      "Court line painting & marking",
    ],
  },
];

// ─── Product Categories ─────────────────────────────────────
export const productCategories: ProductCategory[] = [
  {
    id: "be",
    slug: "basketball-equipment",
    name: "Basketball Equipment",
    description: "Full range of basketball poles (fixed, moveable, height-adjustable, portable) for indoor and outdoor courts.",
    icon: "🏀",
    image: "/pdf-images/img_p5_x298.png",
    count: 8,
  },
  {
    id: "og",
    slug: "outdoor-gym-equipment",
    name: "Outdoor Gym",
    description: "Durable outdoor fitness equipment for parks, communities, and public spaces designed for all.",
    icon: "💪",
    image: "/pdf-images/img_p3_x229.png",
    count: 12,
  },
  {
    id: "sf",
    slug: "sports-flooring",
    name: "Sports Flooring",
    description: "Complete range of sports surfaces: EPDM rubber, acrylic systems, PP tiles, and premium wooden.",
    icon: "🏟️",
    image: "/pdf-images/img_p4_x249.png",
    count: 6,
  },
  {
    id: "gp",
    slug: "goal-posts",
    name: "Goal Posts",
    description: "All types of goal posts (Football, Tennis, Volleyball, Badminton, Hockey) to standards.",
    icon: "⚽",
    image: "/pdf-images/img_p6_x365.png",
    count: 5,
  },
  {
    id: "cp",
    slug: "childrens-play-equipment",
    name: "Children's Play",
    description: "Safe and vibrant children's park equipment: slides, see-saws, climbers on EPDM floors.",
    icon: "🎠",
    image: "/pdf-images/img_p7_13.png",
    count: 8,
  },
  {
    id: "ve",
    slug: "volleyball-equipment",
    name: "Volleyball & TT",
    description: "Volleyball posts, lawn tennis poles, and professional table tennis tables for institutions.",
    icon: "🏐",
    image: "/pdf-images/img_p8_x479.png",
    count: 4,
  },
];

// ─── Products ───────────────────────────────────────────────
export const products: Product[] = [
  // (We map categories image as fallback for individual products if needed, or specific ones)
  {
    id: "bp-fix-safety",
    slug: "basketball-pole-fix-safety-padding",
    name: "Basketball Pole Fix — Safety Crash Padding on Board",
    category: "Basketball Equipment",
    categorySlug: "basketball-equipment",
    description: "Fixed basketball pole with full safety crash padding on the backboard for maximum player protection.",
    image: "/pdf-images/img_p5_x283.png",
    features: ["Fixed installation", "Safety crash padding", "Weather-resistant steel", "Standard backboard"],
  },
  // (Adding a few more mappings to demo)
  {
    id: "og-elliptical",
    slug: "elliptical-trainer",
    name: "Elliptical Trainer",
    category: "Outdoor Gym Equipment",
    categorySlug: "outdoor-gym-equipment",
    description: "Outdoor elliptical trainer for full-body cardio workouts.",
    image: "/pdf-images/img_p4_x245.png",
    features: ["Full body workout", "Low impact", "Smooth operation", "Weather-proof"],
  },
  {
    id: "sf-acrylic-8",
    slug: "8-layer-acrylic-system",
    name: "8 Layer Acrylic System",
    category: "Sports Flooring",
    categorySlug: "sports-flooring",
    description: "Premium 8-layer acrylic sports flooring system offering superior cushioning.",
    image: "/pdf-images/img_p4_x264.png",
    features: ["8 application layers", "Superior cushioning", "High durability", "Tournament grade"],
  },
  {
    id: "gp-football",
    slug: "football-goal-post",
    name: "Football Goal Post",
    category: "Goal Posts",
    categorySlug: "goal-posts",
    description: "Standard and customized football goal posts for outdoor pitches, schools, and clubs.",
    image: "/pdf-images/img_p6_x326.png",
    features: ["FIFA dimensions", "Galvanized steel", "Ground socket / portable", "Net hooks included"],
  },
];

// ─── Projects ───────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "p1",
    title: "Outdoor Basketball Court",
    location: "Patna, Bihar",
    type: "Basketball Court",
    description: "Full-size outdoor basketball court with EPDM flooring, fixed poles and LED lighting.",
    image: "/pdf-images/img_p2_x174.png",
    year: 2024,
  },
  {
    id: "p2",
    title: "Children's EPDM Play Area",
    location: "Ranchi, Jharkhand",
    type: "Children's Play Area",
    description: "Vibrant EPDM rubber-floored park with slides, see-saws, and climbers.",
    image: "/pdf-images/img_p7_5.png",
    year: 2024,
  },
  {
    id: "p3",
    title: "Multi-Sport Acrylic Court",
    location: "Dhanbad, Jharkhand",
    type: "Multi-Sport Court",
    description: "8-layer acrylic surface multi-sport court with multi-line markings.",
    image: "/pdf-images/img_p7_x446.png",
    year: 2023,
  },
  {
    id: "p4",
    title: "Outdoor Fitness Park",
    location: "Gaya, Bihar",
    type: "Outdoor Gym",
    description: "12-station outdoor fitness park in public setup with EPDM floor surrounds.",
    image: "/pdf-images/img_p3_x233.png",
    year: 2023,
  },
  {
    id: "p5",
    title: "Football Ground Turf",
    location: "Muzaffarpur, Bihar",
    type: "Football Court",
    description: "Full-size 5-a-side football court with FIFA-quality artificial grass.",
    image: "/pdf-images/img_p8_x507.png",
    year: 2023,
  },
  {
    id: "p6",
    title: "Indoor Badminton Complex",
    location: "Bokaro, Jharkhand",
    type: "Badminton Court",
    description: "4-court indoor badminton complex with wooden sports flooring and synthetic mats.",
    image: "/pdf-images/img_p8_x493.png",
    year: 2022,
  },
];

// ─── Clients ────────────────────────────────────────────────
export const clients: Client[] = [
  { id: "c1", name: "Government of Bihar", sector: "Government", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Emblem_of_Bihar.svg/800px-Emblem_of_Bihar.svg.png" },
  { id: "c2", name: "Government of Jharkhand", sector: "Government", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Jharkhand_Rajakiya_Chihna.jpg/800px-Jharkhand_Rajakiya_Chihna.jpg" },
  { id: "c3", name: "Patna Municipal Corporation", sector: "Municipal", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5a/Patna_Municipal_Corporation_logo.png/220px-Patna_Municipal_Corporation_logo.png" },
  { id: "c4", name: "DPS Patna", sector: "Education", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b3/Delhi_Public_School_Society_logo.svg/1200px-Delhi_Public_School_Society_logo.svg.png" },
  { id: "c5", name: "Sports Authority of India", sector: "Sports Authority", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f6/Sports_Authority_of_India_logo.svg/1200px-Sports_Authority_of_India_logo.svg.png" },
  { id: "c6", name: "NTPC Township", sector: "Corporate", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/NTPC_Logo.svg/1200px-NTPC_Logo.svg.png" },
];

export const certifications: Certification[] = [
  {
    id: "cert1",
    name: "ISO 9001:2015",
    issuer: "International Organization for Standardization",
    year: "2023",
    image: "/pdf-images/img_p0_x29.png",
    description:
      "Aaffinity Sports Infra is an ISO 9001:2015 certified company, demonstrating our commitment to consistent quality management systems and customer satisfaction.",
  },
];

export const whyChooseUs = [
  { icon: "🏆", title: "ISO 9001:2015 Certified", description: "Our quality management meets international standards." },
  { icon: "🌍", title: "Pan-India Reach", description: "Serving clients across 18+ states." },
  { icon: "⚙️", title: "End-to-End Solutions", description: "Handle everything under one roof." },
  { icon: "💡", title: "Innovative Products", description: "Cutting-edge equipment globally sourced." },
  { icon: "🤝", title: "Customer First", description: "Success is measured by total customer satisfaction." },
  { icon: "🔒", title: "Safety Assured", description: "Compliance with all international safety criteria." },
];

export const contactInfo: ContactInfo = {
  address: ["7th Floor, 704, B-Block, White House Appartement,", "Patna - 800001, Bihar"],
  phones: ["9534300090", "9540004206"],
  email: "enquire.affinity@gmail.com",
  website: "www.affinitysportsinfra.com",
};

export const branchAddress: ContactInfo = {
  address: ["D/75, Road No.-1, Ashok Nagar,", "Ranchi, Jharkhand - 834002"],
  phones: ["9534300090"],
  email: "enquire.affinity@gmail.com",
  website: "www.affinitysportsinfra.com",
};
