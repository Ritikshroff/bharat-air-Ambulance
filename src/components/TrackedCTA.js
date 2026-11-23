"use client";

import React from "react";
import { trackCallClick, trackWhatsAppClick } from "@/utils/analytics";

/**
 * Reusable client-side Call CTA for Server Components and Client Components alike.
 * Dispatches `emergency_call_click` to GTM dataLayer on user interaction.
 */
export function TrackedCallLink({
  href = "tel:+918882383902",
  serviceName = "General Emergency",
  cityName = "Pan-India",
  className = "",
  children,
  ...props
}) {
  return (
    <a
      href={href}
      onClick={() => trackCallClick(serviceName, cityName)}
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}

/**
 * Reusable client-side WhatsApp CTA for Server Components and Client Components alike.
 * Dispatches `whatsapp_chat_click` to GTM dataLayer on user interaction.
 */
export function TrackedWhatsAppLink({
  href = "https://wa.me/918882383902",
  serviceName = "General Emergency",
  cityName = "Pan-India",
  className = "",
  children,
  ...props
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(serviceName, cityName)}
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}
