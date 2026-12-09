import { CheckCircle2, ArrowRight, Sparkles, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFormModal } from "@/components/forms/FormModalContext";
import hexPattern from "@/assets/hex-pattern.png";

const criteria = [
  "Alignment with conscious living and clean-label standards",
  "Zero harmful toxins, fillers, or fake health claims",
  "Authentic brand storytelling and transparent sourcing",
  "Ready for curated offline customer discovery and scaling",
];

const EarlyAccessSection = () => {
  const { openEarlyAccess, openBrandForm } = useFormModal();

  return (
    <section id="early-access" className="py-16 md:py-20 bg-[#FAFBF8] relative overflow-hidden">
      {/* Hex watermark */}
      <div 
        className="absolute -right-20 top-10 w-[550px] h-[550px] bg-no-repeat bg-contain opacity-25 pointer-events-none"
        style={{ backgroundImage: `url(${hexPattern})` }}
      />
      <div 
        className="absolute -left-20 bottom-10 w-[400px] h-[400px] bg-no-repeat bg-contain opacity-15 pointer-events-none"
        style={{ backgroundImage: `url(${hexPattern})` }}
      />

      <div className="container px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="border-l-4 border-forest pl-3">
                <span className="text-xs md:text-sm font-semibold uppercase tracking-widest text-forest">
                  JOIN THE MOVEMENT
                </span>
              </div>

              <h2 className="font-display text-3xl md:text-5xl font-bold text-deep leading-tight">
                Early Access.
                <span className="block text-forest mt-1">Now Open.</span>
              </h2>

              <p className="text-lg text-deep/80 leading-relaxed font-sans">
                Whether you&apos;re a conscious consumer waiting to experience our stores or a clean-label brand ready to scale offline, apply below in under a minute.
              </p>

              <div className="p-6 rounded-3xl bg-sage/60 border border-forest/20 space-y-4">
                <h3 className="font-display text-xl font-bold text-deep">
                  What our curation team looks for:
                </h3>
                <div className="space-y-3">
                  {criteria.map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-deep/85 font-sans">
                      <CheckCircle2 className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-forest/15 shadow-sm text-xs text-deep/75">
                <p>
                  <strong className="text-forest">Note:</strong> All brand submissions undergo review by our curation council to ensure customer trust and store synergy.
                </p>
              </div>
            </div>

            {/* Right Column: Two Interactive Popup Form Cards */}
            <div className="space-y-6 relative z-10">
              {/* Card 1: Early Access Form Popup Trigger */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-elevated border-2 border-forest/15 hover:border-forest/35 transition-all">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-sage text-forest flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-1">
                      FOR CONSUMERS &amp; MEMBERS
                    </span>
                    <h3 className="font-display text-2xl font-bold text-deep">
                      Get Early Access to The Conscious Life
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-deep/75 font-sans leading-relaxed mb-6">
                  Be the first in Nagpur, Raipur, or Indore to taste, test, and experience clean-label brands with early launch invites.
                </p>
                <Button
                  size="lg"
                  onClick={openEarlyAccess}
                  className="w-full h-12 bg-forest hover:bg-forest/90 text-white font-semibold rounded-xl shadow-md border border-lime/30 group"
                >
                  Open Early Access Form
                  <ArrowRight className="w-4 h-4 ml-2 text-lime transition-transform group-hover:translate-x-1" />
                </Button>
              </div>

              {/* Card 2: Brand Form Popup Trigger */}
              <div className="bg-forest text-white rounded-3xl p-6 sm:p-8 shadow-elevated border-2 border-lime/30">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-lime border border-lime/25 flex items-center justify-center flex-shrink-0">
                    <Store className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-lime block mb-1">
                      FOR CONSCIOUS BRANDS
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Brand Onboarding Application
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-white/80 font-sans leading-relaxed mb-6">
                  Applying for curated shelf space, experiential tasting zones, and real-time shopper analytics? Submit your brand profile.
                </p>
                <Button
                  size="lg"
                  onClick={openBrandForm}
                  className="w-full h-12 bg-lime hover:bg-lime/90 text-deep font-bold rounded-xl shadow-md group"
                >
                  Apply as a Brand
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EarlyAccessSection;
