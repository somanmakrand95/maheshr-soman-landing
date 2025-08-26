import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle2, FileText, Landmark, Scale, Calculator, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// ------------------------------
// Landing Page for: 
// MAHESH RAMCHANDRA SOMAN (Proprietor Firm)
// Theme updated to match magnuminvest.in (Deep Blue + Gold + White)
// ------------------------------

const WHATSAPP_NUMBER = "918308296900"; // Updated office mobile in international format
const PHONE_DISPLAY_MOBILE = "+91 83082 96900";
const PHONE_DISPLAY_LANDLINE = "0253-2306981, 2312547";
const EMAIL = "contact@maheshrsoman.com"; // change later if needed
const ADDRESS_LINE = "1/2, Shankar Apartment, Raja Shivaji Marg, Darshan Kendra Road";
const ADDRESS_LINE2 = "Near SSK Solitaire Hotel, Tidke Colony, Nashik 422002";

// Brand colors
const primary = "#0A2A43"; // Deep Blue
const secondary = "#CFAE60"; // Gold
const background = "#FFFFFF"; // White

const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </section>
);

const Stat = ({ value, label }) => (
  <div className="text-center">
    <div className="text-3xl md:text-4xl font-bold" style={{ color: secondary }}>{value}</div>
    <div className="text-sm opacity-80 mt-1">{label}</div>
  </div>
);

const ServiceCard = ({ icon: Icon, title, points }) => (
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-shadow h-full border border-gray-200">
    <CardContent className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl" style={{ backgroundColor: primary, color: "white" }}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold" style={{ color: primary }}>{title}</h3>
      </div>
      <ul className="space-y-2 text-sm">
        {points.map((p, i) => (
          <li key={i} className="flex gap-2">
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: secondary }} />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

const Field = ({ label, children }) => (
  <label className="block">
    <span className="text-sm font-medium" style={{ color: primary }}>{label}</span>
    <div className="mt-1">{children}</div>
  </label>
);

export default function LandingPage() {
  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      "Hello, I'd like assistance with taxation/accounting services."
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  const handleCallMobile = () => {
    window.location.href = `tel:${PHONE_DISPLAY_MOBILE.replace(/\s+/g, "")}`;
  };

  const handleCallLandline = () => {
    window.location.href = `tel:${PHONE_DISPLAY_LANDLINE.replace(/\s+/g, "")}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:${EMAIL}`;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: background, color: primary }}>
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b" style={{ backgroundColor: background }}>
        <Section className="flex items-center justify-between py-3">
          <a href="#top" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl grid place-items-center font-bold" style={{ backgroundColor: primary, color: "white" }}>MS</div>
            <div>
              <div className="text-sm leading-tight">Mahesh Ramchandra</div>
              <div className="text-base font-semibold leading-tight -mt-0.5">SOMAN</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#services" className="hover:opacity-80">Services</a>
            <a href="#about" className="hover:opacity-80">About</a>
            <a href="#clients" className="hover:opacity-80">Clients</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button onClick={handleWhatsApp} className="rounded-2xl" style={{ backgroundColor: secondary, color: primary }}>
              Chat on WhatsApp
            </Button>
          </div>
        </Section>
      </header>

      {/* CONTACT */}
      <Section id="contact" className="py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold" style={{ color: primary }}>Get in Touch</h2>
            <p className="mt-2" style={{ color: "#475569" }}>We’re available Mon–Sat, 10:00–19:00 IST.</p>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-start gap-3"><Phone className="w-4 h-4 mt-0.5" /> <span>{PHONE_DISPLAY_LANDLINE}</span></div>
              <div className="flex items-start gap-3"><Phone className="w-4 h-4 mt-0.5" /> <a href={`tel:${PHONE_DISPLAY_MOBILE.replace(/\s+/g, "")}`} className="hover:underline">{PHONE_DISPLAY_MOBILE}</a></div>
              <div className="flex items-start gap-3"><Mail className="w-4 h-4 mt-0.5" /> <a href={`mailto:${EMAIL}`} className="hover:underline">{EMAIL}</a></div>
              <div className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5" />
                <div>
                  <div>{ADDRESS_LINE}</div>
                  <div>{ADDRESS_LINE2}</div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Button onClick={handleWhatsApp} className="rounded-2xl" style={{ backgroundColor: secondary, color: primary }}>WhatsApp</Button>
              <Button variant="outline" onClick={handleCallMobile} className="rounded-2xl" style={{ borderColor: primary, color: primary }}>Call Mobile</Button>
              <Button variant="outline" onClick={handleCallLandline} className="rounded-2xl" style={{ borderColor: primary, color: primary }}>Call Landline</Button>
            </div>
          </div>
          <div className="rounded-3xl border p-6" style={{ backgroundColor: "#F8FAFC" }}>
            <div className="text-sm font-semibold mb-4" style={{ color: primary }}>Send a Message</div>
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Full Name"><Input placeholder="Your name" /></Field>
              <Field label="Mobile Number"><Input placeholder="10-digit mobile" /></Field>
            </div>
            <div className="mt-3">
              <Field label="Your Message"><Textarea rows={5} placeholder="How can we help?" /></Field>
            </div>
            <div className="mt-4 flex gap-3">
              <Button onClick={handleWhatsApp} className="rounded-2xl" style={{ backgroundColor: secondary, color: primary }}>Submit via WhatsApp</Button>
              <Button variant="outline" onClick={handleEmail} className="rounded-2xl" style={{ borderColor: primary, color: primary }}>Email This</Button>
            </div>
            <p className="text-xs text-gray-500 mt-3">We typically respond within 24–48 hours.</p>
          </div>
        </div>
      </Section>
    </div>
  );
}
