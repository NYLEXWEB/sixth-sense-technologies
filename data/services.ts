import { ComponentType } from "react";
import {
  Camera,
  Wifi,
  Network,
  KeyRound,
  Fingerprint,
  PhoneCall,
  Laptop,
  Server,
  ShieldCheck,
  Cpu,
  FileCode,
  LayoutGrid,
  Home,
} from "lucide-react";

export interface ServiceItem {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  glowColor: string;
  iconColor: string;
  image: string;
  href: string;
  pricing?: string;
  featured?: boolean;
  badge?: string;
  highlights?: string[];
  category: "core" | "enterprise";
}

export const coreServicesList: ServiceItem[] = [
  {
    title: "CCTV Installation",
    description:
      "Indoor and outdoor IP and analog CCTV camera systems with DVR/NVR installation, neat cabling, night vision, and mobile monitoring.",
    icon: Camera,
    glowColor: "rgba(15, 108, 189, 0.12)",
    iconColor: "text-primary",
    image: "/images/best-cctv-dealer-thiruvananthapuram-security-catalog.png",
    href: "/cctv-installation-thiruvananthapuram",
    pricing: "Starting from ₹15,000",
    badge: "4-Camera Package",
    highlights: ["Hikvision", "CP Plus", "Dahua"],
    category: "core",
  },
  {
    title: "AI CCTV Alert",
    description:
      "Smart AI detection cameras with instant mobile alerts, remote live viewing, night-time alert scheduling, two-way talk on compatible cameras, and upgrade assessment for existing CCTV.",
    icon: ShieldCheck,
    glowColor: "rgba(15, 108, 189, 0.14)",
    iconColor: "text-primary",
    image: "/images/smart-wifi-outdoor-security-camera-installation.png",
    href: "/ai-cctv-alert-thiruvananthapuram",
    pricing: "Contact Us for Pricing & Quotation",
    highlights: ["Smart AI Detection", "Mobile Alerts"],
    category: "core",
  },
  {
    title: "Gate Automation",
    description:
      "Automatic sliding and swing gate systems for homes and commercial properties with remote operation and safety accessories.",
    icon: LayoutGrid,
    glowColor: "rgba(15, 108, 189, 0.28)",
    iconColor: "text-white",
    image: "/images/smart-gate-automation-access-control.jpg",
    href: "/gate-automation-thiruvananthapuram",
    pricing: "Starting from ₹35,000",
    featured: true,
    badge: "Main Service",
    highlights: ["Sliding & Swing", "Remote Control"],
    category: "core",
  },
  {
    title: "Smart Door Lock",
    description:
      "Fingerprint, PIN, and RFID card Smart Door Lock models with keyless entry, professional installation, and access configuration.",
    icon: KeyRound,
    glowColor: "rgba(249, 115, 22, 0.12)",
    iconColor: "text-orange-500",
    image: "/images/biometric-rfid-access-control-security-terminals.png",
    href: "/smart-door-lock-thiruvananthapuram",
    pricing: "Starting from ₹4,500",
    highlights: ["Fingerprint", "PIN & Card"],
    category: "core",
  },
  {
    title: "Video Door Phone",
    description:
      "Indoor display monitors, two-way audio communication, visitor identification, and door release integration for homes and offices.",
    icon: PhoneCall,
    glowColor: "rgba(14, 165, 233, 0.12)",
    iconColor: "text-sky-500",
    image: "/images/smart-video-door-phone-intercom-displays.png",
    href: "/video-door-phone-thiruvananthapuram",
    pricing: "Contact Us for Pricing & Quotation",
    category: "core",
  },
  {
    title: "Home Automation",
    description:
      "Smart lighting control, smart switches, compatible appliance automation, and mobile-based device control tailored to your space.",
    icon: Home,
    glowColor: "rgba(22, 163, 74, 0.12)",
    iconColor: "text-success-green",
    image: "/images/smart-home-automation-wall-controller-panel-dubai.png",
    href: "/home-automation-thiruvananthapuram",
    pricing: "Contact Us for Pricing & Quotation",
    category: "core",
  },
  {
    title: "Access Control & Biometrics",
    description:
      "Fingerprint access control, biometric attendance systems, RFID card and PIN entry, and door access controllers for organizations.",
    icon: Fingerprint,
    glowColor: "rgba(217, 70, 239, 0.12)",
    iconColor: "text-pink-600",
    image: "/images/biometric-attendance-system-face-fingerprint-scanner.png",
    href: "/access-control-biometrics-thiruvananthapuram",
    pricing: "Contact Us for Pricing & Quotation",
    category: "core",
  },
  {
    title: "IT Infrastructure",
    description:
      "Structured CAT6/CAT7 network cabling, fiber optic networking, network racks, server setup, and ongoing office network maintenance.",
    icon: Network,
    glowColor: "rgba(124, 58, 237, 0.12)",
    iconColor: "text-purple-600",
    image: "/images/enterprise-servers-cabling-network-infrastructure-rack.png",
    href: "/it-infrastructure-thiruvananthapuram",
    pricing: "Contact Us for Pricing & Quotation",
    category: "core",
  },
];

export const additionalServicesList: ServiceItem[] = [
  {
    title: "Smart WiFi Cameras",
    description:
      "App-managed indoor/outdoor wireless cameras with motion alerts, night vision, and flexible viewing options.",
    icon: Wifi,
    glowColor: "rgba(22, 163, 74, 0.12)",
    iconColor: "text-success-green",
    image: "/images/smart-wifi-outdoor-security-camera-installation.png",
    href: "/cctv-installation-thiruvananthapuram",
    category: "enterprise",
  },
  {
    title: "Structured Cabling",
    description:
      "Shielded CAT6 / CAT7 cable routing, organized patch panels, and clean rack enclosures for business connectivity.",
    icon: Network,
    glowColor: "rgba(124, 58, 237, 0.12)",
    iconColor: "text-purple-600",
    image: "/images/structured-networking-cabling-solutions-kerala.png",
    href: "/it-infrastructure-thiruvananthapuram",
    category: "enterprise",
  },
  {
    title: "Fiber Networking",
    description:
      "High-throughput optical fiber laying, splicing, and media converter setups for long-distance network links.",
    icon: Cpu,
    glowColor: "rgba(13, 148, 136, 0.12)",
    iconColor: "text-teal-600",
    image: "/images/high-throughput-fiber-optic-networking-lay-splicing.png",
    href: "/it-infrastructure-thiruvananthapuram",
    category: "enterprise",
  },
  {
    title: "Enterprise Systems",
    description:
      "Custom ERP, CRM, inventory management, and POS integrations to streamline business operations.",
    icon: FileCode,
    glowColor: "rgba(236, 72, 153, 0.12)",
    iconColor: "text-pink-500",
    image: "/images/custom-erp-crm-enterprise-software-solutions.png",
    href: "/#software",
    category: "enterprise",
  },
  {
    title: "Server Solutions",
    description:
      "Configuration of local server towers, rack integration, and network-attached storage (NAS) setups.",
    icon: Server,
    glowColor: "rgba(99, 102, 241, 0.12)",
    iconColor: "text-indigo-500",
    image: "/images/enterprise-servers-cabling-network-infrastructure-rack.png",
    href: "/it-infrastructure-thiruvananthapuram",
    category: "enterprise",
  },
  {
    title: "Cyber Security",
    description:
      "Dedicated firewall configurations, secure subnet routing, and network security setup for business offices.",
    icon: ShieldCheck,
    glowColor: "rgba(220, 38, 38, 0.12)",
    iconColor: "text-red-600",
    image: "/images/hardware-firewall-secure-subnet-cybersecurity-audit.png",
    href: "/it-infrastructure-thiruvananthapuram",
    category: "enterprise",
  },
  {
    title: "Workstation Diagnostics",
    description:
      "Technical health checks, OS troubleshooting, and hardware maintenance for business workstations and laptops.",
    icon: Laptop,
    glowColor: "rgba(107, 114, 128, 0.12)",
    iconColor: "text-gray-600",
    image: "/images/corporate-workstations-laptops-technical-diagnostics.png",
    href: "/#contact",
    category: "enterprise",
  },
];

export const servicesList: ServiceItem[] = [
  ...coreServicesList,
  ...additionalServicesList,
];
