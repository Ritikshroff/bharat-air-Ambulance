/**
 * Analytics & Conversion Tracking Utility for Google Tag Manager (GTM)
 * Uses window.dataLayer as the single source of truth for all events.
 * GA4 and third-party tags are configured and routed directly within GTM.
 */

export const trackEvent = (eventName, eventParams = {}) => {
  if (typeof window === "undefined") return;

  const enrichedParams = {
    ...eventParams,
    page_location: window.location.href,
    page_path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  // Google Tag Manager (dataLayer is the single source of truth)
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...enrichedParams,
  });
};

export const trackCallClick = (service = "General Emergency", city = "India") => {
  trackEvent("emergency_call_click", {
    service_name: service,
    city_name: city,
    contact_type: "phone",
    phone_number: "+919555325902",
  });
};

export const trackWhatsAppClick = (service = "General Emergency", city = "India") => {
  trackEvent("whatsapp_chat_click", {
    service_name: service,
    city_name: city,
    contact_type: "whatsapp",
  });
};

export const trackFormSubmit = (formName = "Quick Quote Form", details = {}) => {
  trackEvent("generate_lead", {
    form_name: formName,
    ...details,
  });
};
