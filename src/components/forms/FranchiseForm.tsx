import React, { useState } from "react";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField, SelectInput, inputBaseClasses } from "./FormField";
import {
  isValidEmail,
  isValidPhone,
  submitFormToAppsScript,
} from "@/lib/formSubmission";
import { toast } from "sonner";

const INVESTMENT_OPTIONS = [
  "₹40–55 L",
  "₹55 L–1 Cr",
  "Above ₹1 Cr",
  "Below ₹40 L",
] as const;

const HEAR_ABOUT_OPTIONS = [
  "Instagram",
  "LinkedIn",
  "Referral",
  "Event",
  "Website",
  "Other",
] as const;

const FranchiseForm = () => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [cityTerritory, setCityTerritory] = useState("");
  const [investmentBudget, setInvestmentBudget] = useState("");
  const [hearAboutUs, setHearAboutUs] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = "Full Name is required.";
    if (!isValidPhone(phoneNumber)) {
      next.phoneNumber = "Please enter a valid 10-digit phone number.";
    }
    if (!isValidEmail(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!cityTerritory.trim()) {
      next.cityTerritory = "Please enter the City / Territory you are interested in.";
    }
    if (!investmentBudget) {
      next.investmentBudget = "Please select your available investment budget.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const result = await submitFormToAppsScript({
      formType: "franchise",
      fullName: fullName.trim(),
      phoneNumber: phoneNumber.trim(),
      email: email.trim(),
      cityTerritory: cityTerritory.trim(),
      investmentBudget,
      hearAboutUs,
      additionalNotes: additionalNotes.trim(),
    });
    setIsSubmitting(false);

    if (result.ok) {
      setIsSubmitted(true);
      toast.success("Franchise inquiry submitted successfully!");
    } else {
      toast.error(result.message);
    }
  };

  if (isSubmitted) {
    return (
      <div className="py-10 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-sage text-forest flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h3 className="font-display text-2xl font-bold text-deep">
          Franchise Application Received!
        </h3>
        <p className="text-sm md:text-base text-deep/75 max-w-md mx-auto leading-relaxed">
          Thank you, <span className="font-semibold text-deep">{fullName}</span>. Our franchise team has received your inquiry and will get back to you within 3–5 working days regarding <span className="font-semibold text-forest">{cityTerritory}</span>.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setIsSubmitted(false);
            setFullName("");
            setPhoneNumber("");
            setEmail("");
            setCityTerritory("");
            setInvestmentBudget("");
            setHearAboutUs("");
            setAdditionalNotes("");
          }}
          className="mt-2 border-forest/30 text-forest hover:bg-sage/60"
        >
          Submit another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <FormField
          id="fr-fullName"
          label="Full Name"
          required
          error={errors.fullName}
        >
          <input
            id="fr-fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            className={inputBaseClasses}
          />
        </FormField>

        <FormField
          id="fr-phone"
          label="Phone Number"
          required
          error={errors.phoneNumber}
        >
          <input
            id="fr-phone"
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+91 98765 43210"
            className={inputBaseClasses}
          />
        </FormField>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField
          id="fr-email"
          label="Email Address"
          required
          error={errors.email}
        >
          <input
            id="fr-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputBaseClasses}
          />
        </FormField>

        <FormField
          id="fr-city"
          label="City / Territory You Want to Open TCL In"
          required
          error={errors.cityTerritory}
        >
          <input
            id="fr-city"
            type="text"
            value={cityTerritory}
            onChange={(e) => setCityTerritory(e.target.value)}
            placeholder="e.g. Nagpur, Raipur, Indore"
            className={inputBaseClasses}
          />
        </FormField>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField
          id="fr-budget"
          label="Investment Budget Available"
          required
          error={errors.investmentBudget}
        >
          <SelectInput
            id="fr-budget"
            value={investmentBudget}
            onChange={(e) => setInvestmentBudget(e.target.value)}
            options={INVESTMENT_OPTIONS}
            placeholder="Select investment range"
          />
        </FormField>

        <FormField
          id="fr-hear"
          label="How did you hear about us?"
        >
          <SelectInput
            id="fr-hear"
            value={hearAboutUs}
            onChange={(e) => setHearAboutUs(e.target.value)}
            options={HEAR_ABOUT_OPTIONS}
            placeholder="Select option (optional)"
          />
        </FormField>
      </div>

      <FormField
        id="fr-notes"
        label="Anything else you'd like us to know?"
      >
        <textarea
          id="fr-notes"
          rows={3}
          value={additionalNotes}
          onChange={(e) => setAdditionalNotes(e.target.value)}
          placeholder="Tell us about your retail background, preferred high-street area, or questions (optional)"
          className={inputBaseClasses}
        />
      </FormField>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 bg-forest hover:bg-forest/90 text-white font-semibold rounded-xl shadow-elevated border border-lime/30 text-base mt-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Submitting Application...
          </>
        ) : (
          <>
            Submit Franchise Application
            <ArrowRight className="w-4 h-4 ml-2 text-lime" />
          </>
        )}
      </Button>
    </form>
  );
};

export default FranchiseForm;
