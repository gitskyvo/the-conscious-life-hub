import React, { createContext, useContext, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import EarlyAccessForm from "./EarlyAccessForm";
import BrandForm from "./BrandForm";

type ActiveModalType = "early_access" | "brand" | null;

interface FormModalContextValue {
  openEarlyAccess: () => void;
  openBrandForm: () => void;
  closeModal: () => void;
}

const FormModalContext = createContext<FormModalContextValue | undefined>(
  undefined,
);

export const FormModalProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);

  const openEarlyAccess = () => setActiveModal("early_access");
  const openBrandForm = () => setActiveModal("brand");
  const closeModal = () => setActiveModal(null);

  return (
    <FormModalContext.Provider
      value={{ openEarlyAccess, openBrandForm, closeModal }}
    >
      {children}

      <Dialog
        open={activeModal !== null}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
      >
        <DialogContent className="w-[95vw] sm:w-[90vw] max-w-2xl max-h-[90dvh] overflow-y-auto bg-white text-deep border-2 border-forest/15 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <DialogHeader className="text-left space-y-2 pb-2 border-b border-forest/10">
            <div className="border-l-4 border-forest pl-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-forest">
                {activeModal === "early_access"
                  ? "CUSTOMER EARLY ACCESS"
                  : "BRAND PARTNERSHIP"}
              </span>
            </div>
            <DialogTitle className="font-display text-2xl sm:text-3xl font-bold text-deep leading-tight">
              {activeModal === "early_access"
                ? "Get Early Access to The Conscious Life"
                : "Apply to Onboard Your Brand"}
            </DialogTitle>
            <DialogDescription className="text-sm text-deep/75 font-sans">
              {activeModal === "early_access"
                ? "Join the launch waitlist for exclusive previews, expert consultations, and community invites."
                : "Share your clean-label brand details and our curation council will get in touch."}
            </DialogDescription>
          </DialogHeader>

          <div className="pt-2">
            {activeModal === "early_access" && (
              <EarlyAccessForm onSuccess={closeModal} />
            )}
            {activeModal === "brand" && <BrandForm onSuccess={closeModal} />}
          </div>
        </DialogContent>
      </Dialog>
    </FormModalContext.Provider>
  );
};

export const useFormModal = () => {
  const ctx = useContext(FormModalContext);
  if (!ctx) {
    throw new Error("useFormModal must be used inside FormModalProvider");
  }
  return ctx;
};
