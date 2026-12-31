import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import StitchContactPage from "@/components/StitchContactPage";
import Footer from "@/components/Footer";
import StitchFloatingActions from "@/components/StitchFloatingActions";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Sixth Sense Technologies | Thiruvananthapuram & GCC",
  },
  description:
    "Contact Sixth Sense Technologies in Thiruvananthapuram for a FREE Site Visit & Quotation. Call or WhatsApp +91 97471 68484 (India) or +966 51 071 6234 (Gulf WhatsApp Only). Open 9:00 AM – 9:00 PM.",
  alternates: {
    canonical: "https://www.sensixglobal.com/contact",
  },
  openGraph: {
    title: "Contact Sixth Sense Technologies | Thiruvananthapuram & GCC",
    description:
      "Request a FREE Site Visit & Quotation in Thiruvananthapuram. Call or WhatsApp +91 97471 68484.",
    url: "https://www.sensixglobal.com/contact",
    siteName: "Sixth Sense Technologies",
    locale: "en_US",
    type: "website",
  },
};

export default function ContactRoutePage() {
  return (
    <>
      <Navbar />
      <StitchContactPage />
      <Footer />
      <StitchFloatingActions />
    </>
  );
}
