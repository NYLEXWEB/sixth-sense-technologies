import { ComponentType } from "react";
import {
  Camera,
  LayoutGrid,
  KeyRound,
  PhoneCall,
  Home,
  Fingerprint,
  Network,
  Cable,
  Smartphone,
  Wrench,
  Shield,
  Sliders,
  Radio,
  Lock,
  Users,
  Settings,
  Monitor,
  Volume2,
  DoorOpen,
  Lightbulb,
  Zap,
  ToggleRight,
  Building2,
  CreditCard,
  Clock,
  Server,
  HardDrive,
  Activity,
} from "lucide-react";

export interface ServiceOffering {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
}

export interface ServiceBrand {
  name: string;
  logo: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  serviceName: string;
  eyebrow: string;
  heading: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  whatsappText: string;
  offeringsHeading: string;
  offeringsSubheading: string;
  offerings: ServiceOffering[];
  featuresHeading: string;
  featuresSubheading: string;
  features: {
    title: string;
    description: string;
  }[];
  brandsHeading?: string;
  brandsDescription?: string;
  brands?: ServiceBrand[];
  pricing: {
    confirmed: boolean;
    badge: string;
    headline: string;
    priceDisplay?: string;
    note: string;
    bullets: string[];
  };
  faqs: ServiceFAQ[];
  contactServiceOption: string;
}

export const servicePagesData: Record<string, ServicePageData> = {
  "cctv-installation-thiruvananthapuram": {
    slug: "cctv-installation-thiruvananthapuram",
    serviceName: "CCTV Installation",
    eyebrow: "Surveillance & Security Cameras",
    heading: "CCTV Installation in Thiruvananthapuram",
    intro:
      "Sixth Sense Technologies provides professional CCTV installation for homes, apartments, shops, offices, and commercial properties in Thiruvananthapuram. From site planning and cabling to recorder setup and mobile viewing configuration, we handle every step cleanly.",
    heroImage: "/media/cctv.webp",
    heroImageAlt: "Professional CCTV camera installation options in Thiruvananthapuram",
    secondaryImage: "/images/driveway-surveillance-bullet-security-camera-kowdiar.webp",
    secondaryImageAlt: "Outdoor bullet CCTV camera installed on a residential driveway in Kowdiar",
    whatsappText:
      "Hi, I would like to inquire about CCTV Installation in Thiruvananthapuram and request a quotation.",
    offeringsHeading: "What We Offer",
    offeringsSubheading:
      "Complete surveillance camera setups tailored to your property layout and monitoring needs.",
    offerings: [
      {
        title: "Residential & Commercial CCTV",
        description:
          "Surveillance systems designed for independent homes, villas, apartments, retail stores, offices, and commercial buildings.",
        icon: Camera,
      },
      {
        title: "Indoor & Outdoor Cameras",
        description:
          "Dome, bullet, and weather-suitable camera options selected for entryways, corridors, parking areas, and open exteriors.",
        icon: Shield,
      },
      {
        title: "IP & Analog CCTV Systems",
        description:
          "Both IP network camera setups and analog HD camera systems, planned according to your budget and cabling structure.",
        icon: Network,
      },
      {
        title: "Camera Placement & Cabling",
        description:
          "Careful site assessment to position cameras for clear coverage, with neat and organized cable routing.",
        icon: Cable,
      },
      {
        title: "DVR / NVR Installation",
        description:
          "Installation and configuration of DVR or NVR recording units with hard disk setup and playback checks.",
        icon: HardDrive,
      },
      {
        title: "Remote Mobile Monitoring",
        description:
          "App setup on your smartphone so you can check live views and recorded footage remotely where internet is available.",
        icon: Smartphone,
      },
    ],
    featuresHeading: "Key Capabilities & Support",
    featuresSubheading:
      "Practical camera features and reliable after-installation assistance for day-to-day peace of mind.",
    features: [
      {
        title: "Night Vision & Recording",
        description:
          "Cameras equipped for low-light and night monitoring, paired with continuous or scheduled recording configurations.",
      },
      {
        title: "Site-Specific Coverage Planning",
        description:
          "We walk through entry gates, perimeters, staircases, and indoor rooms before recommending camera counts and angles.",
      },
      {
        title: "Clean Cabling & Power Setup",
        description:
          "Proper conduit routing, labelled connections, and tidy recorder placement to keep installations neat and maintainable.",
      },
      {
        title: "Maintenance & After-Installation Support",
        description:
          "Ongoing assistance for troubleshooting, camera realignment, playback checks, and system servicing whenever needed.",
      },
    ],
    brandsHeading: "CCTV Brands We Install",
    brandsDescription:
      "We supply and install cameras and recorders from trusted surveillance brands. Exact models are selected based on your site requirements and budget.",
    brands: [
      { name: "Hikvision", logo: "/brands/hikvision.svg" },
      { name: "CP Plus", logo: "/brands/cp-plus.svg" },
      { name: "Dahua", logo: "/brands/dahua.svg" },
      { name: "Honeywell", logo: "/brands/honeywell.svg" },
      { name: "Bosch", logo: "/brands/bosch.svg" },
    ],
    pricing: {
      confirmed: true,
      badge: "Starting Package",
      headline: "4-Camera CCTV Package",
      priceDisplay: "Starting from ₹15,000",
      note: "Final pricing depends on camera brand, resolution, storage capacity, cabling distance, and site requirements. Contact us for a custom quotation after a site assessment.",
      bullets: [
        "Site assessment and camera placement planning",
        "Choice of Hikvision, CP Plus, Dahua, Honeywell, or Bosch",
        "DVR/NVR configuration and mobile app setup",
      ],
    },
    faqs: [
      {
        question: "How much does CCTV installation cost in Thiruvananthapuram?",
        answer:
          "A 4-camera CCTV installation starts from ₹15,000, subject to site requirements. Final cost depends on camera brand, resolution, storage capacity, and cabling distance.",
      },
      {
        question: "Do you provide a free site visit?",
        answer:
          "Yes, free site visit and quotation are available in Thiruvananthapuram and our nearby service areas to inspect camera positions and share a clear estimate.",
      },
      {
        question: "Can I view CCTV footage on my mobile?",
        answer:
          "Yes, compatible CCTV systems support remote live viewing on your smartphone where a suitable internet connection is available.",
      },
      {
        question: "Which CCTV brands do you support?",
        answer:
          "We support and install Hikvision, CP Plus, Dahua, Honeywell, and Bosch CCTV systems.",
      },
      {
        question: "Do you provide support after installation?",
        answer:
          "Yes, post-installation service and support are available for camera checks, configuration help, troubleshooting, and repairs.",
      },
    ],
    contactServiceOption: "CCTV Integration",
  },

  "ai-cctv-alert-thiruvananthapuram": {
    slug: "ai-cctv-alert-thiruvananthapuram",
    serviceName: "AI CCTV Alert",
    eyebrow: "Smart Detection & Mobile Alerts",
    heading: "AI CCTV Alert in Thiruvananthapuram",
    intro:
      "Get instant mobile notifications when suspicious movement or people are detected on your property. Sixth Sense Technologies installs AI CCTV Alert systems and assesses existing CCTV setups for smart alert upgrades across Thiruvananthapuram.",
    heroImage: "/images/smart-wifi-outdoor-security-camera-installation.webp",
    heroImageAlt: "AI CCTV Alert smart security camera installation in Thiruvananthapuram",
    secondaryImage: "/media/cctv.webp",
    secondaryImageAlt: "AI-enabled CCTV surveillance monitoring and mobile alert setup",
    whatsappText:
      "Hi, I would like to inquire about AI CCTV Alert in Thiruvananthapuram and request a FREE Site Visit & Quotation.",
    offeringsHeading: "What We Offer",
    offeringsSubheading:
      "Smart AI detection, remote live viewing, night-time scheduling, and compatible system upgrades.",
    offerings: [
      {
        title: "Smart AI Detection",
        description:
          "AI cameras detect suspicious movement and people and send instant alerts to the owner's mobile phone.",
        icon: Shield,
      },
      {
        title: "Remote Live Viewing",
        description:
          "View your CCTV camera footage live from anywhere using your mobile phone when connected to a suitable internet connection.",
        icon: Smartphone,
      },
      {
        title: "Existing CCTV Upgrade",
        description:
          "Existing CCTV systems can be upgraded to support smart AI alerts, subject to compatibility and technical assessment.",
        icon: Wrench,
      },
      {
        title: "Night-Time Scheduling",
        description:
          "Alerts can be specially scheduled for night-time hours according to your property and security requirements.",
        icon: Clock,
      },
      {
        title: "Two-Way Talk",
        description:
          "Speak back through compatible cameras using the two-way communication feature, depending on the selected camera hardware.",
        icon: Volume2,
      },
    ],
    featuresHeading: "Key Capabilities & Compatibility",
    featuresSubheading:
      "Honest technical assessment for new AI CCTV Alert installations and upgrades to existing CCTV systems.",
    features: [
      {
        title: "Smart AI Detection & Night-Time Scheduling",
        description:
          "AI cameras detect suspicious movement and people and send instant alerts to your mobile phone, with custom night-time alert schedules.",
      },
      {
        title: "Existing CCTV Upgrade & Two-Way Talk",
        description:
          "Existing CCTV systems may be upgraded for smart AI alerts subject to compatibility and technical assessment. Two-way talk is available on compatible camera models.",
      },
    ],
    pricing: {
      confirmed: false,
      badge: "FREE Site Visit & Quotation",
      headline: "Contact Us for Pricing & Quotation",
      note: "Final pricing depends on whether you are installing new AI cameras or upgrading an existing compatible CCTV system, camera count, and site requirements.",
      bullets: [
        "FREE Site Visit & Quotation across Thiruvananthapuram",
        "Compatibility and technical assessment for existing CCTV systems",
        "Mobile app configuration, alert scheduling, and post-installation support",
      ],
    },
    faqs: [
      {
        question: "What is an AI CCTV alert system?",
        answer:
          "An AI CCTV alert system uses smart detection cameras or recorders to identify suspicious movement and people and send instant notifications to your mobile phone.",
      },
      {
        question: "Can my existing CCTV system be upgraded?",
        answer:
          "Many existing CCTV systems can be upgraded to support smart AI alerts, subject to compatibility and a technical assessment of your current cameras, cabling, and DVR/NVR.",
      },
      {
        question: "Can I schedule alerts specifically for night-time?",
        answer:
          "Yes, alerts can be scheduled specifically for night-time hours or custom time windows according to your requirements.",
      },
      {
        question: "Can I talk through the CCTV camera?",
        answer:
          "Yes, compatible cameras that include built-in microphone and speaker hardware support two-way talk. Not every camera model includes two-way audio, so we recommend compatible models based on your needs.",
      },
      {
        question: "Do I need an internet connection to receive mobile alerts?",
        answer:
          "Yes, a working internet connection at the site and on your mobile phone is required for remote live viewing and receiving instant mobile alerts.",
      },
    ],
    contactServiceOption: "AI CCTV Alert",
  },

  "gate-automation-thiruvananthapuram": {
    slug: "gate-automation-thiruvananthapuram",
    serviceName: "Gate Automation",
    eyebrow: "Automated Entrance Systems",
    heading: "Gate Automation in Thiruvananthapuram",
    intro:
      "Upgrade your driveway or commercial entrance with reliable automatic gate systems. Sixth Sense Technologies installs sliding and swing gate automation in Thiruvananthapuram with remote operation, safety accessories, and ongoing maintenance support.",
    heroImage: "/media/gate-automation.webp",
    heroImageAlt: "Automatic gate automation system for residential and commercial entrances",
    secondaryImage: "/images/heavy-duty-swing-sliding-gate-automation-motor.webp",
    secondaryImageAlt: "Heavy duty swing and sliding gate automation motor unit",
    whatsappText:
      "Hi, I would like to inquire about Gate Automation in Thiruvananthapuram and request a quotation.",
    offeringsHeading: "What We Offer",
    offeringsSubheading:
      "Motorized gate solutions suited for residential villas, apartments, offices, and commercial premises.",
    offerings: [
      {
        title: "Automatic Sliding Gate Systems",
        description:
          "Motorized track-based sliding gate setups suitable for homes, apartments, and commercial properties with straight gate travel.",
        icon: LayoutGrid,
      },
      {
        title: "Automatic Swing Gate Systems",
        description:
          "Automated single or double leaf swing gate operators selected based on gate weight, width, and pillar clearance.",
        icon: DoorOpen,
      },
      {
        title: "Residential & Commercial Automation",
        description:
          "Practical solutions sized for everyday family driveways as well as busier commercial and institutional entrances.",
        icon: Building2,
      },
      {
        title: "Remote-Controlled Gate Operation",
        description:
          "Handheld remote controls that let you open and close your gate comfortably without stepping out of your vehicle.",
        icon: Radio,
      },
      {
        title: "Access Control Integration",
        description:
          "Integration with compatible intercoms, push buttons, keypads, or access control devices depending on the chosen setup.",
        icon: Lock,
      },
      {
        title: "Safety Sensors & Accessories",
        description:
          "Photocell safety sensors and suitable automation accessories to help prevent accidental closing on obstacles.",
        icon: Shield,
      },
    ],
    featuresHeading: "Installation & System Highlights",
    featuresSubheading:
      "Every gate is different, so we inspect weight, alignment, and track condition before recommending a motor.",
    features: [
      {
        title: "Site Evaluation Before Installation",
        description:
          "We check gate structure, hinge smoothness, track level, and electrical supply before choosing the right automation unit.",
      },
      {
        title: "Existing Gate Compatibility Check",
        description:
          "Many well-aligned existing sliding and swing gates can be automated after mechanical inspection and any needed adjustments.",
      },
      {
        title: "Power Backup Options",
        description:
          "Battery backup or inverter compatibility depends on the specific automation model selected for your site.",
      },
      {
        title: "Installation & Maintenance",
        description:
          "Complete mounting, wiring, remote pairing, safety calibration, and service support to keep your gate moving smoothly.",
      },
    ],
    brandsHeading: "Automation Brands We Work With",
    brandsDescription:
      "We supply and service established gate automation brands. Model availability depends on gate type, weight, and usage frequency.",
    brands: [
      { name: "CAME", logo: "/brands/came.svg" },
      { name: "Nice", logo: "/brands/nice.svg" },
      { name: "Beninca", logo: "/brands/beninca.svg" },
      { name: "FAAC", logo: "/brands/faac.svg" },
      { name: "Somfy", logo: "/brands/somfy.svg" },
      { name: "BFT", logo: "/brands/bft.svg" },
    ],
    pricing: {
      confirmed: true,
      badge: "Starting Price",
      headline: "Gate Automation",
      priceDisplay: "Starting from ₹35,000",
      note: "Final cost depends on gate type (sliding or swing), gate size and weight, motor brand, civil/electrical work, and optional accessories.",
      bullets: [
        "On-site inspection of sliding or swing gate mechanics",
        "Remote controls and compatible safety sensor planning",
        "Clear itemized quotation before installation begins",
      ],
    },
    faqs: [
      {
        question: "What is the difference between sliding and swing gate automation?",
        answer:
          "Sliding gate automation moves a gate horizontally along a track and suits straight driveways with limited inward space, while swing gate automation opens single or double gate leaves inward or outward on hinges.",
      },
      {
        question: "Can I operate an automated gate using a remote?",
        answer:
          "Yes. Our gate automation setups include remote-controlled operation so you can open and close the gate conveniently from inside your home or vehicle.",
      },
      {
        question: "Is power backup available?",
        answer:
          "Power backup availability depends on the selected gate automation system and model. Some models support battery backup or inverter connection, while others use manual release during power outages.",
      },
      {
        question: "How much does gate automation cost in Thiruvananthapuram?",
        answer:
          "Gate automation starts from ₹35,000, depending on gate type (sliding or swing), gate size and weight, motor brand, and site requirements.",
      },
      {
        question: "Do you provide installation and support?",
        answer:
          "Yes. We handle complete installation, testing, and post-installation maintenance and servicing for gate automation systems.",
      },
    ],
    contactServiceOption: "Gate Automation",
  },

  "smart-door-lock-thiruvananthapuram": {
    slug: "smart-door-lock-thiruvananthapuram",
    serviceName: "Smart Door Lock",
    eyebrow: "Keyless Door Security",
    heading: "Smart Door Lock in Thiruvananthapuram",
    intro:
      "Make home and office entry simpler and more controlled with a professionally installed Smart Door Lock. Sixth Sense Technologies helps you choose, fit, and configure keyless Smart Door Lock models suited to your door type and daily access needs.",
    heroImage: "/media/smart-door-lock.webp",
    heroImageAlt: "Smart Door Lock keyless entry systems for homes and offices",
    secondaryImage: "/images/biometric-entrance-gateway-access-control-trivandrum.webp",
    secondaryImageAlt: "Installed Smart Door Lock and electronic door entry setup in Thiruvananthapuram",
    whatsappText:
      "Hi, I would like to inquire about Smart Door Lock installation in Thiruvananthapuram and request a quotation.",
    offeringsHeading: "What We Offer",
    offeringsSubheading:
      "Practical Smart Door Lock options for main doors, bedrooms, apartments, villas, and office rooms.",
    offerings: [
      {
        title: "Fingerprint-Enabled Door Locks",
        description:
          "Biometric Smart Door Lock options that let authorized family members or staff unlock the door quickly using registered fingerprints.",
        icon: Fingerprint,
      },
      {
        title: "PIN / Password Access",
        description:
          "Numeric keypad Smart Door Lock models for keyless entry using personal PIN codes where supported.",
        icon: KeyRound,
      },
      {
        title: "RFID / Card-Based Unlocking",
        description:
          "Smart Door Lock models supporting RFID cards or tags for convenient access in homes, rentals, and offices where supported.",
        icon: CreditCard,
      },
      {
        title: "Keyless Entry Systems",
        description:
          "Reduce reliance on physical keys with modern Smart Door Lock setups tailored to everyday residential or office use.",
        icon: Lock,
      },
      {
        title: "Residential & Commercial Smart Locks",
        description:
          "Smart Door Lock solutions suited for apartments, independent houses, cabins, meeting rooms, and commercial doors.",
        icon: Building2,
      },
      {
        title: "User Access Management & Configuration",
        description:
          "Professional fitting along with setup of authorized users, PINs, cards, and basic usage guidance after installation.",
        icon: Users,
      },
    ],
    featuresHeading: "What to Know Before Choosing a Smart Door Lock",
    featuresSubheading:
      "Unlocking options and compatibility depend on the specific Smart Door Lock model and your door material.",
    features: [
      {
        title: "Model-Dependent Unlocking Methods",
        description:
          "Some Smart Door Lock models combine fingerprint, PIN, RFID card, and mechanical key options, while others include selected methods. We help you match features to your needs.",
      },
      {
        title: "Door Material & Thickness Check",
        description:
          "Before installation, we verify your door material, thickness, and frame alignment to recommend a compatible Smart Door Lock.",
      },
      {
        title: "Low-Battery Alerts & Backup Entry",
        description:
          "Many Smart Door Lock models provide low-battery warnings and backup options such as a mechanical key or emergency external power port, depending on the model.",
      },
      {
        title: "Neat Installation & Setup",
        description:
          "Accurate mortise alignment, secure fastening, user enrollment, and functional testing before handover.",
      },
    ],
    pricing: {
      confirmed: true,
      badge: "Starting Price",
      headline: "Smart Door Lock",
      priceDisplay: "Starting from ₹4,500",
      note: "Final price depends on the Smart Door Lock model, unlocking methods supported, door compatibility, and installation requirements.",
      bullets: [
        "Door compatibility check before recommending a model",
        "Professional Smart Door Lock fitting and alignment",
        "Initial user registration and operation walkthrough",
      ],
    },
    faqs: [
      {
        question: "Can smart door locks be opened using fingerprints?",
        answer:
          "Yes, if you choose a fingerprint-enabled Smart Door Lock model. Available unlocking methods vary by model, and we help you select the right Smart Door Lock for your needs.",
      },
      {
        question: "Do smart locks support PIN and access cards?",
        answer:
          "Many Smart Door Lock models support PIN/password entry and RFID access card unlocking, either individually or alongside fingerprint access depending on the selected model.",
      },
      {
        question: "Are smart locks compatible with every door?",
        answer:
          "Not every smart lock fits every door. Compatibility depends on door material, thickness, and frame condition, so we inspect your door before recommending and installing a model.",
      },
      {
        question: "How much does a smart door lock cost?",
        answer:
          "Smart Door Lock models start from ₹4,500, depending on the model, supported unlocking methods, and door installation requirements.",
      },
      {
        question: "Do you provide installation?",
        answer:
          "Yes, we provide door compatibility checks, professional Smart Door Lock installation, alignment, and initial user setup in Thiruvananthapuram.",
      },
    ],
    contactServiceOption: "Biometric Entrance Access",
  },

  "video-door-phone-thiruvananthapuram": {
    slug: "video-door-phone-thiruvananthapuram",
    serviceName: "Video Door Phone",
    eyebrow: "Visitor Screening & Intercom",
    heading: "Video Door Phone in Thiruvananthapuram",
    intro:
      "See and speak with visitors before opening your door or gate. Sixth Sense Technologies installs Video Door Phone systems for apartments, villas, independent houses, and offices across Thiruvananthapuram.",
    heroImage: "/media/video-door-phone.webp",
    heroImageAlt: "Video door phone indoor display monitor and outdoor unit",
    secondaryImage: "/images/smart-intercom-villa-gate-video-door-phone-sasthamangalam.webp",
    secondaryImageAlt: "Video door phone installed at a residential villa gate in Sasthamangalam",
    whatsappText:
      "Hi, I would like to inquire about Video Door Phone installation in Thiruvananthapuram and request pricing and a quotation.",
    offeringsHeading: "What We Offer",
    offeringsSubheading:
      "Clear visitor communication systems designed for safer entry management at homes and workplaces.",
    offerings: [
      {
        title: "Video Door Phone Installation",
        description:
          "End-to-end installation of outdoor calling units and indoor monitors with tidy wiring and testing.",
        icon: PhoneCall,
      },
      {
        title: "Visitor Identification",
        description:
          "Check who is standing at your gate or main door visually from indoors before granting entry.",
        icon: Monitor,
      },
      {
        title: "Indoor Display Monitor",
        description:
          "Wall-mounted indoor screens sized for comfortable viewing and simple everyday operation.",
        icon: Sliders,
      },
      {
        title: "Two-Way Audio Communication",
        description:
          "Speak clearly with visitors at the gate or doorway directly through the indoor monitor.",
        icon: Volume2,
      },
      {
        title: "Door Release Integration",
        description:
          "Unlock compatible electric locks or gate releases from inside the property where supported by your setup.",
        icon: DoorOpen,
      },
      {
        title: "Apartments, Villas & Offices",
        description:
          "Single-home and multi-floor Video Door Phone setups configured to match your entrance layout.",
        icon: Building2,
      },
    ],
    featuresHeading: "System Capabilities",
    featuresSubheading:
      "Features such as smartphone connectivity and door release depend on the specific model and wiring layout.",
    features: [
      {
        title: "IP & Analog Intercom Options",
        description:
          "We help you choose between wired analog and IP-based Video Door Phone systems depending on your building wiring and requirements.",
      },
      {
        title: "Smartphone Connectivity (Model-Dependent)",
        description:
          "Selected IP or Wi-Fi-enabled models allow visitor alerts and viewing on a smartphone where internet is available.",
      },
      {
        title: "Clean Cabling & Placement",
        description:
          "Outdoor unit positioning for clear visitor framing and indoor monitor placement at a convenient height.",
      },
      {
        title: "Configuration & Walkthrough",
        description:
          "We test ringing, video clarity, audio levels, and lock release (if integrated) and show you how to use the system.",
      },
    ],
    brandsHeading: "Video Door Phone Brands",
    brandsDescription:
      "We install Video Door Phone systems from recognized brands based on availability and property requirements.",
    brands: [
      { name: "Hikvision", logo: "/brands/hikvision.svg" },
      { name: "Dahua", logo: "/brands/dahua.svg" },
      { name: "CP Plus", logo: "/brands/cp-plus.svg" },
      { name: "Panasonic", logo: "/brands/panasonic.svg" },
      { name: "Legrand", logo: "/brands/legrand.svg" },
      { name: "Godrej", logo: "/brands/godrej.svg" },
    ],
    pricing: {
      confirmed: false,
      badge: "Custom Quotation",
      headline: "Contact Us for Pricing & Quotation",
      note: "Video Door Phone pricing depends on the system type (analog or IP), screen size, number of indoor monitors, cabling distance, and optional door release integration. Contact us for a site assessment and accurate quote.",
      bullets: [
        "Site inspection to plan outdoor and indoor unit placement",
        "Recommendations tailored to apartments, villas, or offices",
        "Clear quotation before any installation work begins",
      ],
    },
    faqs: [
      {
        question: "What is a video door phone?",
        answer:
          "A video door phone is a security intercom system with an outdoor camera unit and an indoor monitor that lets you see and speak with visitors before opening your door or gate.",
      },
      {
        question: "Can I see visitors before opening the door?",
        answer:
          "Yes. When a visitor presses the outdoor call button, you can view them on the indoor display monitor before deciding to open the door.",
      },
      {
        question: "Does the system support two-way communication?",
        answer:
          "Yes. Two-way audio communication allows you to talk with the visitor and hear their response clearly from indoors.",
      },
      {
        question: "Can it be connected to a smartphone?",
        answer:
          "Smartphone connectivity is available on compatible IP or Wi-Fi-enabled video door phone models when connected to the internet. We can recommend suitable models if mobile alerts are important to you.",
      },
      {
        question: "Do you install video door phones in apartments and villas?",
        answer:
          "Yes. We install video door phones in apartments, villas, independent homes, and offices across Thiruvananthapuram.",
      },
    ],
    contactServiceOption: "Video Door Phone System",
  },

  "home-automation-thiruvananthapuram": {
    slug: "home-automation-thiruvananthapuram",
    serviceName: "Home Automation",
    eyebrow: "Smart Living & Control",
    heading: "Home Automation in Thiruvananthapuram",
    intro:
      "Bring convenient lighting and appliance control into your home or workplace. Sixth Sense Technologies installs custom home automation solutions in Thiruvananthapuram designed around your rooms, wiring, and everyday routines.",
    heroImage: "/media/home-automation.webp",
    heroImageAlt: "Smart home automation wall controller panel for lighting and appliance control",
    secondaryImage: "/images/smart-wifi-outdoor-security-camera-installation.webp",
    secondaryImageAlt: "Connected smart home security and automation device",
    whatsappText:
      "Hi, I would like to inquire about Home Automation in Thiruvananthapuram and request pricing and a quotation.",
    offeringsHeading: "What We Offer",
    offeringsSubheading:
      "Practical automation upgrades built for both newly constructed properties and existing spaces.",
    offerings: [
      {
        title: "Smart Home Automation Solutions",
        description:
          "Custom room-by-room automation setups that simplify everyday lighting and electrical control.",
        icon: Home,
      },
      {
        title: "Smart Lighting Control",
        description:
          "Operate lights individually or in convenient groups using wall switches, schedules, or mobile apps where supported.",
        icon: Lightbulb,
      },
      {
        title: "Automated Electrical Appliances",
        description:
          "Control compatible fans and electrical appliances safely using rated smart controllers and relays.",
        icon: Zap,
      },
      {
        title: "Mobile-Based Device Control",
        description:
          "Manage connected lights and compatible devices directly from your smartphone app.",
        icon: Smartphone,
      },
      {
        title: "Smart Switches & Controllers",
        description:
          "Installation of smart switch modules and controllers suited to your existing switchboards or new interior layouts.",
        icon: ToggleRight,
      },
      {
        title: "Residential & Commercial Automation",
        description:
          "Tailored automation installations for homes, villas, apartments, cabins, and office spaces.",
        icon: Building2,
      },
    ],
    featuresHeading: "Planned Around Your Property",
    featuresSubheading:
      "We assess your wiring and daily usage habits so the automation system stays simple and dependable.",
    features: [
      {
        title: "Custom Installation Scope",
        description:
          "Start with a single room or plan full-home automation based on your priorities and property layout.",
      },
      {
        title: "Retrofit Options for Existing Homes",
        description:
          "Many existing homes can be upgraded with compatible smart switches or behind-switch controllers after an electrical check.",
      },
      {
        title: "Grouped Control & Scheduling",
        description:
          "Where supported by the chosen platform, group multiple lights or devices together for convenient one-tap control.",
      },
      {
        title: "Setup & Handover Guidance",
        description:
          "App configuration, switch testing, and straightforward guidance so every family member or staff member can use it easily.",
      },
    ],
    pricing: {
      confirmed: false,
      badge: "Custom Quotation",
      headline: "Contact Us for Pricing & Quotation",
      note: "Home automation costs depend on the number of rooms, switch points, compatible appliances, and chosen controllers. Contact us to arrange a site assessment and tailored quotation.",
      bullets: [
        "On-site review of switchboards and wiring layout",
        "Flexible scope from individual rooms to full properties",
        "Transparent quotation prepared after requirements discussion",
      ],
    },
    faqs: [
      {
        question: "What is home automation?",
        answer:
          "Home automation connects lighting, switches, and compatible electrical appliances to smart controllers so you can manage them more conveniently using apps, schedules, or grouped controls.",
      },
      {
        question: "Can I control lights using my smartphone?",
        answer:
          "Yes. With compatible smart switches or controllers configured with your mobile app, you can turn lights on or off from your smartphone.",
      },
      {
        question: "Can existing homes be upgraded with smart automation?",
        answer:
          "In many cases, yes. Existing homes can often be upgraded using retrofit smart switches or modules, depending on the switchboard space and existing wiring. We inspect the site before recommending options.",
      },
      {
        question: "Can multiple devices be controlled together?",
        answer:
          "Yes, depending on the selected automation platform and compatible devices, multiple lights or appliances can be grouped and controlled together.",
      },
      {
        question: "Do you provide installation and configuration?",
        answer:
          "Yes. Sixth Sense Technologies handles installation, controller configuration, mobile app setup, and basic user guidance.",
      },
    ],
    contactServiceOption: "Smart WiFi Camera Setup",
  },

  "access-control-biometrics-thiruvananthapuram": {
    slug: "access-control-biometrics-thiruvananthapuram",
    serviceName: "Access Control & Biometrics",
    eyebrow: "Entry Control & Attendance",
    heading: "Access Control & Biometric Systems in Thiruvananthapuram",
    intro:
      "Manage who enters your premises and keep accurate employee attendance records. Sixth Sense Technologies installs fingerprint, RFID card, PIN, and door access control systems for offices, institutions, and commercial spaces in Thiruvananthapuram.",
    heroImage: "/media/access-control.webp",
    heroImageAlt: "Biometric attendance and access control fingerprint terminal",
    secondaryImage: "/images/biometric-entrance-gateway-access-control-trivandrum.webp",
    secondaryImageAlt: "Commercial biometric entrance gateway in Thiruvananthapuram",
    whatsappText:
      "Hi, I would like to inquire about Access Control & Biometric Systems in Thiruvananthapuram and request pricing and a quotation.",
    offeringsHeading: "What We Offer",
    offeringsSubheading:
      "Reliable access management and attendance tracking tailored for workplaces, schools, clinics, and commercial buildings.",
    offerings: [
      {
        title: "Fingerprint Access Control",
        description:
          "Biometric terminals that verify registered fingerprints to control entry into offices, cabins, or restricted rooms.",
        icon: Fingerprint,
      },
      {
        title: "Biometric Attendance Systems",
        description:
          "Dedicated attendance devices for recording employee check-in and check-out logs accurately.",
        icon: Clock,
      },
      {
        title: "RFID Card & PIN-Based Access",
        description:
          "Card readers and numeric keypads for flexible employee or visitor access where supported by the chosen terminal.",
        icon: CreditCard,
      },
      {
        title: "Door Access Controllers",
        description:
          "Door lock relays, electromagnetic locks, exit buttons, and controller wiring configured for secure entry points.",
        icon: Lock,
      },
      {
        title: "Employee Attendance Management",
        description:
          "Configuration of compatible attendance software to organize logs and generate entry records.",
        icon: Users,
      },
      {
        title: "Access Management Configuration",
        description:
          "Set up user profiles, entry permissions, and restricted door rules based on staff roles and schedules.",
        icon: Settings,
      },
    ],
    featuresHeading: "Built for Commercial & Institutional Security",
    featuresSubheading:
      "Practical door security and attendance workflows matched to your team size and door hardware.",
    features: [
      {
        title: "Role-Based Entry Restrictions",
        description:
          "Restrict specific doors or sensitive areas to authorized employees only, depending on the controller and software configuration.",
      },
      {
        title: "Glass, Wooden & Metal Door Compatibility",
        description:
          "We inspect door frames and hinges on-site to select suitable locking hardware and mounting brackets.",
      },
      {
        title: "Attendance Data Access",
        description:
          "Organize daily check-in and check-out records using compatible software features supported by your selected device.",
      },
      {
        title: "Clean Cabling & User Training",
        description:
          "Organized wiring for power, locks, and network ports, along with a walkthrough for enrolling and managing staff.",
      },
    ],
    brandsHeading: "Biometric & Access Control Brands",
    brandsDescription:
      "We install access control and biometric attendance hardware from established brands based on your facility needs.",
    brands: [
      { name: "eSSL", logo: "/brands/essl.svg" },
      { name: "ZKTeco", logo: "/brands/zkteco.svg" },
      { name: "Matrix", logo: "/brands/matrix.svg" },
      { name: "Suprema", logo: "/brands/suprema.svg" },
      { name: "Hikvision", logo: "/brands/hikvision.svg" },
      { name: "Dahua", logo: "/brands/dahua.svg" },
    ],
    pricing: {
      confirmed: false,
      badge: "Custom Quotation",
      headline: "Contact Us for Pricing & Quotation",
      note: "Pricing depends on the number of doors, attendance terminals, locking hardware, cabling requirements, and brand selected. Contact us for a site visit and quotation.",
      bullets: [
        "Assessment of door types, entry points, and staff count",
        "Standalone attendance or full door access control setups",
        "Clear itemized quotation before installation",
      ],
    },
    faqs: [
      {
        question: "What is a biometric access control system?",
        answer:
          "A biometric access control system verifies a person's unique traits, such as a fingerprint, before granting entry through a controlled door or logging attendance.",
      },
      {
        question: "Does the system support fingerprint access?",
        answer:
          "Yes. We install fingerprint-based access control and biometric attendance terminals. Additional verification modes depend on the selected model.",
      },
      {
        question: "Can RFID cards be used for entry?",
        answer:
          "Yes, on compatible models that support RFID card readers. Many terminals allow card access alone or combined with fingerprint or PIN verification.",
      },
      {
        question: "Can employee attendance be tracked?",
        answer:
          "Yes. Biometric attendance systems record employee check-in and check-out times, which can be reviewed through compatible attendance software.",
      },
      {
        question: "Can access be restricted to specific employees?",
        answer:
          "Yes. Door access controllers can be configured to allow entry only to authorized users for specific doors or areas, depending on the system selected.",
      },
    ],
    contactServiceOption: "Biometric Entrance Access",
  },

  "it-infrastructure-thiruvananthapuram": {
    slug: "it-infrastructure-thiruvananthapuram",
    serviceName: "IT Infrastructure",
    eyebrow: "Business Networking & Server Setup",
    heading: "IT Infrastructure Solutions in Thiruvananthapuram",
    intro:
      "Build a clean, dependable network backbone for your office or commercial space. Sixth Sense Technologies handles structured cabling, fiber optic networking, network racks, server setup, and ongoing troubleshooting in Thiruvananthapuram.",
    heroImage: "/media/it-infrastructure.webp",
    heroImageAlt: "Structured server rack and office network infrastructure",
    secondaryImage: "/images/structured-networking-cabling-solutions-kerala.webp",
    secondaryImageAlt: "CAT6 and CAT7 structured network cabling in Kerala",
    whatsappText:
      "Hi, I would like to inquire about IT Infrastructure Solutions in Thiruvananthapuram and request pricing and a quotation.",
    offeringsHeading: "What We Offer",
    offeringsSubheading:
      "End-to-end office networking and cabling solutions structured for reliable day-to-day business operations.",
    offerings: [
      {
        title: "Structured Network Cabling",
        description:
          "Organized voice and data cabling designed with clean routing, patch panels, and labelled endpoints.",
        icon: Cable,
      },
      {
        title: "CAT6 / CAT7 Networking",
        description:
          "Supply, laying, and termination of CAT6 and CAT7 Ethernet cabling for office workstations, Wi-Fi access points, and IP devices.",
        icon: Network,
      },
      {
        title: "Fiber Optic Networking",
        description:
          "Fiber optic cabling solutions for linking floors, buildings, or longer network runs where high-capacity links are needed.",
        icon: Activity,
      },
      {
        title: "Network Rack Installation",
        description:
          "Wall-mount and floor-standing rack assembly with neat cable management, patch panels, switches, and power strips.",
        icon: HardDrive,
      },
      {
        title: "Server Setup & Configuration",
        description:
          "Installation and basic configuration of office server hardware, local network sharing, and rack integration.",
        icon: Server,
      },
      {
        title: "Troubleshooting & Maintenance",
        description:
          "Ongoing network diagnostics, port checks, fault isolation, and infrastructure maintenance for offices and businesses.",
        icon: Wrench,
      },
    ],
    featuresHeading: "Structured for Reliability",
    featuresSubheading:
      "Clean physical cabling and thoughtful rack organization make future upgrades and troubleshooting much faster.",
    features: [
      {
        title: "Office Networking Infrastructure",
        description:
          "Complete cabling and switch layouts planned around your desks, meeting rooms, printers, access points, and security devices.",
      },
      {
        title: "Labelled & Organized Terminations",
        description:
          "Clear labelling on faceplates and patch panels reduces downtime when tracing connections or relocating workstations.",
      },
      {
        title: "New Offices & Network Upgrades",
        description:
          "Support for fresh office fit-outs as well as reorganizing messy existing racks and replacing faulty cabling runs.",
      },
      {
        title: "Business IT Support",
        description:
          "Practical on-site troubleshooting and maintenance support to keep office connectivity running smoothly.",
      },
    ],
    pricing: {
      confirmed: false,
      badge: "Custom Quotation",
      headline: "Contact Us for Pricing & Quotation",
      note: "IT infrastructure costs depend on the number of network points, cable category (CAT6, CAT7, or fiber), rack size, server scope, and site layout. Contact us for a site visit and quotation.",
      bullets: [
        "On-site assessment of office floor plan and cabling routes",
        "Structured scope covering cabling, racks, switches, and servers",
        "Transparent itemized quotation before execution",
      ],
    },
    faqs: [
      {
        question: "Do you provide office network installation?",
        answer:
          "Yes. We handle complete office network installation in Thiruvananthapuram, including structured cabling, patch panels, switches, rack setup, and basic configuration.",
      },
      {
        question: "Do you install CAT6 and CAT7 cabling?",
        answer:
          "Yes. We supply, lay, and terminate both CAT6 and CAT7 network cabling based on your office requirements and budget.",
      },
      {
        question: "Do you provide fiber optic networking?",
        answer:
          "Yes. We provide fiber optic cabling solutions for high-capacity links and longer-distance connections between floors or buildings.",
      },
      {
        question: "Can you install and configure network racks?",
        answer:
          "Yes. We install and organize network racks with neat cable dressing, patch panels, switch mounting, and labelled connections.",
      },
      {
        question: "Do you provide IT infrastructure maintenance?",
        answer:
          "Yes. We offer troubleshooting, fault checks, and ongoing maintenance support for business networking and IT infrastructure.",
      },
    ],
    contactServiceOption: "Structured IT Networking",
  },
};

export const servicePagesList: ServicePageData[] = [
  servicePagesData["cctv-installation-thiruvananthapuram"],
  servicePagesData["gate-automation-thiruvananthapuram"],
  servicePagesData["smart-door-lock-thiruvananthapuram"],
  servicePagesData["video-door-phone-thiruvananthapuram"],
  servicePagesData["home-automation-thiruvananthapuram"],
  servicePagesData["access-control-biometrics-thiruvananthapuram"],
  servicePagesData["it-infrastructure-thiruvananthapuram"],
];
