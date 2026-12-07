type AnalyticsWindow = Window & {
  gtag?: (command: string, eventName: string, params: Record<string, string>) => void;
};

/**
 * Records a valid booking form handoff to WhatsApp.
 * This is an intent/handoff event, not proof that a message was sent or an
 * appointment was confirmed. Never pass form values or patient identifiers.
 */
export function trackBookingRequestHandoff(city: string, service: string) {
  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.gtag?.("event", "booking_request_handoff", {
    booking_city: city,
    booking_service: service,
    handoff_destination: "whatsapp",
    page_path: window.location.pathname,
    transport_type: "beacon",
  });
}
