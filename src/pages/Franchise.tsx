import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  ArrowRight,
  PackageCheck,
  Wallet,
  Percent,
  Layers,
  ShieldCheck,
  Map,
  Sparkles,
  FileSearch,
  UserCheck,
  Calendar,
  BookOpen,
  Award,
  Mail,
  Phone,
  Globe,
} from "lucide-react";
import "./Franchise.css";
import retailershop from "@/assets/retailershop.jpg";
import hexPattern from "@/assets/hex-pattern.png";
import FranchiseForm from "@/components/forms/FranchiseForm";

const marketStats = [
  {
    value: "US$160B+",
    description:
      "India's health and wellness market in 2025, led by clean-label food, natural skincare and supplements.",
  },
  {
    value: "40–50%",
    description:
      "of order value goes to customer acquisition for many D2C brands, with marketplace fees on top.",
  },
  {
    value: "~8%",
    description:
      "of Indian retail is e-commerce. The rest is still won in stores.",
  },
];

const whyPartnerPoints = [
  {
    icon: PackageCheck,
    title: "No inventory investment",
    description:
      "Brands supply stock on production credit. Your capital goes into interiors and operations only.",
  },
  {
    icon: Wallet,
    title: "Income from day one",
    description:
      "Brand shelf rental pays from opening day, before product sales ramp up.",
  },
  {
    icon: Percent,
    title: "A share of every sale",
    description:
      "~30% of each transaction across all brands, plus events and membership income.",
  },
  {
    icon: Layers,
    title: "Playbook, brand and tech",
    description:
      "Site selection, design, training, launch support and analytics dashboards as one package.",
  },
  {
    icon: ShieldCheck,
    title: "Pre-built brand pipeline",
    description:
      "TCL sources, vets and onboards brands centrally, so you never chase vendors.",
  },
  {
    icon: Map,
    title: "Exclusive territory",
    description:
      "Your zone is protected, with a clear path to multi-unit ownership.",
  },
];

const discoveryFeatures = [
  {
    icon: Sparkles,
    title: "Test, taste and sample",
    description: "Trial zones let customers try before buying.",
  },
  {
    icon: FileSearch,
    title: "Ingredient transparency",
    description: "Clear formulation and sourcing information on every shelf.",
  },
  {
    icon: UserCheck,
    title: "Expert consultation",
    description: "Nutrition, skincare and wellness advisors guide each shopper.",
  },
  {
    icon: Calendar,
    title: "Workshops and events",
    description: "Masterclasses and live demos make the store a community hub.",
  },
  {
    icon: BookOpen,
    title: "Brand storytelling",
    description: "Founders share the craft behind each product.",
  },
  {
    icon: Award,
    title: "Conscious Club",
    description:
      "Green, Gold and Platinum tiers drive repeat visits and recurring income.",
  },
];

const launchSteps = [
  {
    step: "01",
    title: "Apply and approve",
    description: "Profile, territory and background checks.",
  },
  {
    step: "02",
    title: "Agree terms",
    description: "Franchise fee, royalty and territory in a signed agreement.",
  },
  {
    step: "03",
    title: "Design and train",
    description: "Interiors, brand onboarding, tech set-up and staff training.",
  },
  {
    step: "04",
    title: "Launch",
    description: "A community launch event with live sampling and founders.",
  },
];

const Franchise = () => {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  const scrollToForm = () => {
    const el = document.getElementById("franchise-form");
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBF8] font-sans text-deep selection:bg-lime selection:text-deep overflow-x-hidden w-full">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 px-6 overflow-hidden bg-[#FAFBF8]">
        <div
          className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-no-repeat bg-contain opacity-20 pointer-events-none select-none"
          style={{ backgroundImage: `url(${hexPattern})` }}
        />
        <div
          className="absolute -left-24 bottom-0 w-[450px] h-[450px] bg-no-repeat bg-contain opacity-15 pointer-events-none select-none"
          style={{ backgroundImage: `url(${hexPattern})` }}
        />

        <div className="container max-w-[1400px] mx-auto text-center relative z-10">
          <div className="border-l-4 border-forest pl-3 inline-block mb-4">
            <span className="text-xs md:text-sm font-semibold uppercase tracking-widest text-forest">
              Franchise Partner Opportunity
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-deep mb-6 leading-tight tracking-tight max-w-5xl mx-auto">
            Own India&apos;s first experiential store for conscious living.
          </h1>

          <p className="text-lg md:text-2xl text-deep/80 max-w-3xl mx-auto leading-relaxed font-sans mb-6">
            Asset-light. No inventory investment. Income from day one.
          </p>

          <div className="mb-8">
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-sage border border-forest/20 text-forest font-display font-semibold text-sm md:text-base">
              <MapPin className="w-4 h-4 text-forest shrink-0" />
              <span>Launching soon in Nagpur, Raipur and Indore.</span>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <Button
              size="lg"
              className="bg-forest hover:bg-forest/90 text-white font-semibold text-base md:text-lg px-8 py-6 rounded-full shadow-elevated border border-lime/30 transition-all hover:-translate-y-0.5 group"
              onClick={scrollToForm}
            >
              Apply for a franchise
              <ArrowRight className="ml-2 w-5 h-5 text-lime group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* A BOOMING CATEGORY. BRANDS STUCK ONLINE. */}
      <section className="py-16 md:py-20 px-6 bg-white relative overflow-hidden border-y border-forest/10">
        <div
          className="absolute -right-20 top-1/4 w-[500px] h-[500px] bg-no-repeat bg-contain opacity-15 pointer-events-none select-none"
          style={{ backgroundImage: `url(${hexPattern})` }}
        />

        <div className="container max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="border-l-4 border-forest pl-3">
                <span className="text-xs md:text-sm font-semibold uppercase tracking-widest text-forest">
                  THE MARKET OPPORTUNITY
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-bold text-deep leading-tight">
                A booming category. Brands stuck online.
              </h2>

              <p className="text-base md:text-lg text-deep/80 font-sans leading-relaxed">
                Trust, trial and scale are still built offline, and no premium, experience-first destination exists for conscious brands and shoppers. TCL is built for it.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                {marketStats.map((stat) => (
                  <div
                    key={stat.value}
                    className="p-5 rounded-2xl bg-sage/45 border border-forest/15 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="text-2xl lg:text-3xl font-display font-bold text-forest mb-2">
                      {stat.value}
                    </div>
                    <p className="text-xs md:text-sm text-deep/75 leading-relaxed font-sans">
                      {stat.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-forest/15 bg-sage/40 group">
                <img
                  src={retailershop}
                  alt="The Conscious Life experiential retail destination"
                  className="w-full h-[380px] sm:h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-forest/15 shadow-md">
                  <p className="text-xs md:text-sm font-semibold text-deep text-center leading-snug">
                    A category-defining offline destination where conscious brands meet high-intent shoppers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PARTNER WITH TCL */}
      <section className="py-16 md:py-20 px-6 bg-[#FAFBF8] relative overflow-hidden">
        <div
          className="absolute -left-24 top-1/3 w-[520px] h-[520px] bg-no-repeat bg-contain opacity-20 pointer-events-none select-none"
          style={{ backgroundImage: `url(${hexPattern})` }}
        />

        <div className="container max-w-6xl mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="border-l-4 border-forest pl-3 inline-block mb-3">
              <span className="text-xs md:text-sm font-semibold uppercase tracking-widest text-forest">
                WHY PARTNER WITH TCL
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-deep mb-4 leading-tight">
              A Sephora-meets-Apple-Store for conscious living in India.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyPartnerPoints.map((point) => (
              <div
                key={point.title}
                className="group p-7 rounded-3xl bg-white hover:bg-sage/40 border border-forest/15 hover:border-forest/30 shadow-sm hover:shadow-elevated transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-forest text-lime flex items-center justify-center mb-5 shadow-sm group-hover:scale-105 transition-transform">
                  <point.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-deep mb-2.5 leading-snug">
                  {point.title}
                </h3>
                <p className="text-sm md:text-base text-deep/75 font-sans leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A STORE DESIGNED FOR DISCOVERY */}
      <section className="py-16 md:py-20 px-6 bg-white relative overflow-hidden border-y border-forest/10">
        <div
          className="absolute -right-24 top-1/4 w-[550px] h-[550px] bg-no-repeat bg-contain opacity-20 pointer-events-none select-none"
          style={{ backgroundImage: `url(${hexPattern})` }}
        />

        <div className="container max-w-6xl mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="border-l-4 border-forest pl-3 inline-block mb-3">
              <span className="text-xs md:text-sm font-semibold uppercase tracking-widest text-forest">
                IN-STORE EXPERIENCE
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-deep mb-4 leading-tight">
              A store designed for discovery
            </h2>
            <p className="text-base md:text-lg text-deep/80 font-sans leading-relaxed p-4 rounded-2xl bg-sage/50 border border-forest/15 inline-block">
              <strong className="text-forest">Four curated verticals:</strong> Food &amp; Beverages, Skincare &amp; Personal Care, Wellness &amp; Supplements, Lifestyle &amp; Electronics.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {discoveryFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group p-7 rounded-3xl bg-sage/40 hover:bg-sage/75 border border-forest/15 hover:border-forest/30 shadow-sm hover:shadow-elevated transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-forest text-lime flex items-center justify-center mb-5 shadow-sm group-hover:scale-105 transition-transform">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-deep mb-2 leading-snug">
                  {feature.title}
                </h3>
                <p className="text-sm md:text-base text-deep/75 font-sans leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FROM APPLICATION TO LAUNCH DAY */}
      <section className="py-16 md:py-20 px-6 bg-deep text-white relative overflow-hidden">
        <div
          className="absolute inset-0 bg-no-repeat bg-cover opacity-10 pointer-events-none select-none"
          style={{ backgroundImage: `url(${hexPattern})`, backgroundPosition: "center" }}
        />

        <div className="container max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block mb-3">
              <span className="px-4 py-1.5 rounded-full bg-forest text-lime text-xs font-semibold tracking-wider uppercase border border-lime/25">
                PARTNER JOURNEY
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
              From application to launch day
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {launchSteps.map((item) => (
              <div
                key={item.step}
                className="p-7 rounded-3xl bg-white/5 border border-white/15 hover:border-lime/40 backdrop-blur-sm transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-forest text-lime border border-lime/30 flex items-center justify-center font-display font-bold text-lg mb-5">
                  {item.step}
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-white/75 font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LET'S OPEN TCL IN YOUR CITY — 2 COLUMN LAYOUT */}
      <section id="franchise-form" className="py-16 md:py-20 px-6 bg-[#FAFBF8] relative overflow-hidden">
        <div
          className="absolute -right-20 top-10 w-[550px] h-[550px] bg-no-repeat bg-contain opacity-20 pointer-events-none select-none"
          style={{ backgroundImage: `url(${hexPattern})` }}
        />
        <div
          className="absolute -left-20 bottom-10 w-[400px] h-[400px] bg-no-repeat bg-contain opacity-15 pointer-events-none select-none"
          style={{ backgroundImage: `url(${hexPattern})` }}
        />

        <div className="container max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Column 1: Copy, Cities & Contact Info */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="border-l-4 border-forest pl-3">
                <span className="text-xs md:text-sm font-semibold uppercase tracking-widest text-forest">
                  FRANCHISE APPLICATION
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-bold text-deep leading-tight">
                Let&apos;s open TCL in your city.
              </h2>

              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-sage border border-forest/20 text-forest font-display font-bold text-base md:text-lg">
                <MapPin className="w-4 h-4 text-forest shrink-0" />
                <span>Nagpur | Raipur | Indore</span>
              </div>

              <p className="text-base md:text-lg text-deep/80 font-sans leading-relaxed">
                Fill in the form below with your details and our franchise team will get back to you within 3–5 working days.
              </p>

              {/* Contact Info Card */}
              <div className="p-6 rounded-3xl bg-white border border-forest/15 shadow-sm space-y-4">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-forest">
                  Direct Franchise Desk
                </h3>

                <div className="space-y-3 text-sm md:text-base font-sans">
                  <a
                    href="mailto:info@theconsciouslife.in"
                    className="flex items-center gap-3 text-deep hover:text-forest transition-colors font-medium"
                  >
                    <span className="w-9 h-9 rounded-xl bg-sage flex items-center justify-center text-forest shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <span>info@theconsciouslife.in</span>
                  </a>

                  <a
                    href="tel:+919575942900"
                    className="flex items-center gap-3 text-deep hover:text-forest transition-colors font-medium"
                  >
                    <span className="w-9 h-9 rounded-xl bg-sage flex items-center justify-center text-forest shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <span>+91-9575942900</span>
                  </a>

                  <a
                    href="https://theconsciouslife.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-deep hover:text-forest transition-colors font-medium"
                  >
                    <span className="w-9 h-9 rounded-xl bg-sage flex items-center justify-center text-forest shrink-0">
                      <Globe className="w-4 h-4" />
                    </span>
                    <span>theconsciouslife.in</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: Franchise Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-elevated border-2 border-forest/15">
                <div className="mb-5 pb-4 border-b border-forest/10">
                  <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-1">
                    PARTNER INQUIRY
                  </span>
                  <h3 className="font-display text-2xl font-bold text-deep">
                    Franchise Application Form
                  </h3>
                </div>

                <FranchiseForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Franchise;
