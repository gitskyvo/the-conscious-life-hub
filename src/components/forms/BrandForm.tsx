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

const PRODUCT_CATEGORIES = [
  "Food & Beverages",
  "Skincare & Personal Care",
  "Wellness & Supplements",
  "Lifestyle & Electronics",
  "Other (please specify)",
] as const;

const HEAR_ABOUT_OPTIONS = [
  "Instagram",
  "LinkedIn",
  "Referral",
  "Event",
  "Website",
  "Other",
] as const;

interface BrandFormProps {
  onSuccess?: () => void;
}

const BrandForm = ({ onSuccess }: BrandFormProps) => {
  const [brandName, setBrandName] = useState("");
  const [contactNameAndDesignation, setContactNameAndDesignation] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [websiteOrInstagram, setWebsiteOrInstagram] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [otherCategory, setOtherCategory] = useState("");
  const [hearAboutUs, setHearAboutUs] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isOtherCategory = productCategory === "Other (please specify)";

  const validate = () => {
    const next: Record<string, string> = {};
    if (!brandName.trim()) next.brandName = "Brand Name is required.";
    if (!contactNameAndDesignation.trim()) {
      next.contactNameAndDesignation = "Your Name & Designation is required.";
    }
    if (!isValidPhone(phoneNumber)) {
      next.phoneNumber = "Please enter a valid 10-digit WhatsApp/Phone number.";
    }
    if (!isValidEmail(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!productCategory) {
      next.productCategory = "Please select a Product Category.";
    } else if (isOtherCategory && !otherCategory.trim()) {
      next.otherCategory = "Please specify your product category.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const result = await submitFormToAppsScript({
      formType: "brand",
      brandName: brandName.trim(),
      contactNameAndDesignation: contactNameAndDesignation.trim(),
      phoneNumber: phoneNumber.trim(),
      email: email.trim(),
      websiteOrInstagram: websiteOrInstagram.trim(),
      productCategory,
      otherCategory: isOtherCategory ? otherCategory.trim() : "",
      hearAboutUs,
      additionalNotes: additionalNotes.trim(),
    });
    setIsSubmitting(false);

    if (result.ok) {
      setIsSubmitted(true);
      toast.success("Brand application submitted successfully!");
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
          Brand Application Received!
        </h3>
        <p className="text-sm text-deep/75 max-w-md mx-auto leading-relaxed">
          Thank you for applying with <span className="font-semibold text-deep">{brandName}</span>. Our curation team has received your application and will review your brand details shortly.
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
      <div className="grid sm:grid-cols-2 gap-4">
        <FormField
          id="brand-name"
          label="Brand Name"
          required
          error={errors.brandName}
        >
          <input
            id="brand-name"
            type="text"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            placeholder="e.g. Earthborn Botanicals"
            className={inputBaseClasses}
          />
        </FormField>

        <FormField
          id="brand-contact-name"
          label="Your Name & Designation"
          required
          error={errors.contactNameAndDesignation}
        >
          <input
            id="brand-contact-name"
            type="text"
            value={contactNameAndDesignation}
            onChange={(e) => setContactNameAndDesignation(e.target.value)}
            placeholder="e.g. Ananya Rao, Co-Founder"
            className={inputBaseClasses}
          />
        </FormField>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField
          id="brand-phone"
          label="Phone Number (WhatsApp preferred)"
          required
          error={errors.phoneNumber}
        >
          <input
            id="brand-phone"
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+91 98765 43210"
            className={inputBaseClasses}
          />
        </FormField>

        <FormField
          id="brand-email"
          label="Email Address"
          required
          error={errors.email}
        >
          <input
            id="brand-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="founder@yourbrand.com"
            className={inputBaseClasses}
          />
        </FormField>
      </div>

      <FormField
        id="brand-website"
        label="Brand Website / Instagram Link"
      >
        <input
          id="brand-website"
          type="text"
          value={websiteOrInstagram}
          onChange={(e) => setWebsiteOrInstagram(e.target.value)}
          placeholder="https://yourbrand.com or @yourbrand"
          className={inputBaseClasses}
        />
      </FormField>

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField
          id="brand-category"
          label="Product Category"
          required
          error={errors.productCategory}
        >
          <SelectInput
            id="brand-category"
            value={productCategory}
            onChange={(e) => setProductCategory(e.target.value)}
            options={PRODUCT_CATEGORIES}
            placeholder="Select category"
          />
        </FormField>

        <FormField
          id="brand-hear"
          label="How did you hear about us?"
        >
          <SelectInput
            id="brand-hear"
            value={hearAboutUs}
            onChange={(e) => setHearAboutUs(e.target.value)}
            options={HEAR_ABOUT_OPTIONS}
            placeholder="Select option (optional)"
          />
        </FormField>
      </div>

      {isOtherCategory && (
        <FormField
          id="brand-other-category"
          label="Please specify your Product Category"
          required
          error={errors.otherCategory}
        >
          <input
            id="brand-other-category"
            type="text"
            value={otherCategory}
            onChange={(e) => setOtherCategory(e.target.value)}
            placeholder="Specify your category"
            className={inputBaseClasses}
          />
        </FormField>
      )}

      <FormField
        id="brand-notes"
        label="Anything else you'd like us to know?"
      >
        <textarea
          id="brand-notes"
          rows={3}
          value={additionalNotes}
          onChange={(e) => setAdditionalNotes(e.target.value)}
          placeholder="Tell us about your hero SKUs, certifications, or retail goals (optional)"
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
            Submit Brand Application
            <ArrowRight className="w-4 h-4 ml-2 text-lime" />
          </>
        )}
      </Button>
    </form>
  );
};

export default BrandForm;
