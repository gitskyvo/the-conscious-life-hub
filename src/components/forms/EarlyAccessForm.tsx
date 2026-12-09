import React, { useState } from "react";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField, SelectInput, inputBaseClasses } from "./FormField";
import {
  isValidEmail,
  isValidPhone,
  submitFormToAppsScript,
} from "@/lib/formSubmission";
import { toast } from "sonner";

const CITY_OPTIONS = ["Nagpur", "Raipur", "Indore", "Other"] as const;

const EXCITEMENT_OPTIONS = [
  "Food & Beverages",
  "Skincare & Personal Care",
  "Wellness & Supplements",
  "Lifestyle",
] as const;

interface EarlyAccessFormProps {
  onSuccess?: () => void;
}

const EarlyAccessForm = ({ onSuccess }: EarlyAccessFormProps) => {
  const [fullName, setFullName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = "Full Name is required.";
    if (!isValidPhone(whatsappNumber)) {
      next.whatsappNumber = "Please enter a valid 10-digit WhatsApp number.";
    }
    if (!isValidEmail(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!city) next.city = "Please select your city.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const result = await submitFormToAppsScript({
      formType: "early_access",
      fullName: fullName.trim(),
      whatsappNumber: whatsappNumber.trim(),
      email: email.trim(),
      city,
      interests,
    });
    setIsSubmitting(false);

    if (result.ok) {
      setIsSubmitted(true);
      toast.success("You're on the Early Access list!");
    } else {
      toast.error(result.message);
    }
  };

  if (isSubmitted) {
    return (
      <div className="py-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-sage text-forest flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h3 className="font-display text-2xl font-bold text-deep">
          Welcome to The Conscious Life!
        </h3>
        <p className="text-sm text-deep/75 max-w-md mx-auto leading-relaxed">
          Thank you, <span className="font-semibold text-deep">{fullName}</span>. Your early access request for <span className="font-semibold text-forest">{city}</span> has been received. Our team will keep you posted on launch updates.
        </p>
        {onSuccess && (
          <Button
            onClick={onSuccess}
            className="mt-2 bg-forest hover:bg-forest/90 text-white"
          >
            Done
          </Button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField
        id="ea-fullName"
        label="Full Name"
        required
        error={errors.fullName}
      >
        <input
          id="ea-fullName"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Enter your full name"
          className={inputBaseClasses}
        />
      </FormField>

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField
          id="ea-whatsapp"
          label="WhatsApp Number"
          required
          error={errors.whatsappNumber}
        >
          <input
            id="ea-whatsapp"
            type="tel"
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            placeholder="+91 98765 43210"
            className={inputBaseClasses}
          />
        </FormField>

        <FormField
          id="ea-email"
          label="Email Address"
          required
          error={errors.email}
        >
          <input
            id="ea-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputBaseClasses}
          />
        </FormField>
      </div>

      <FormField
        id="ea-city"
        label="Your City"
        required
        error={errors.city}
      >
        <SelectInput
          id="ea-city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          options={CITY_OPTIONS}
          placeholder="Select your city"
        />
      </FormField>

      <div className="space-y-2 pt-1">
        <p className="text-sm font-semibold text-deep">
          What are you most excited about?{" "}
          <span className="text-xs font-normal text-deep/60">(Optional)</span>
        </p>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {EXCITEMENT_OPTIONS.map((item) => {
            const checked = interests.includes(item);
            return (
              <label
                key={item}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-sm cursor-pointer transition-colors ${
                  checked
                    ? "bg-sage/70 border-forest text-deep font-medium"
                    : "bg-[#FAFBF8] border-forest/15 text-deep/80 hover:border-forest/35"
                }`}
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => toggleInterest(item)}
                  className="border-forest data-[state=checked]:bg-forest data-[state=checked]:text-white"
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 bg-forest hover:bg-forest/90 text-white font-semibold rounded-xl shadow-elevated border border-lime/30 text-base mt-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            Get Early Access
            <ArrowRight className="w-4 h-4 ml-2 text-lime" />
          </>
        )}
      </Button>
    </form>
  );
};

export default EarlyAccessForm;
