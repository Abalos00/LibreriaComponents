"use client";

import { NewsletterSignup } from "@/registry/components/NewsletterSignup/component";

export function NewsletterSignupDemo() {
  return (
    <div className="max-w-lg">
      <NewsletterSignup
        title="Notas de interfaz"
        description="Recibe tips de UI y accesibilidad cada semana."
        buttonLabel="Unirme"
      />
    </div>
  );
}
