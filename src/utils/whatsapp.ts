export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  stylist: string;
  date: string;
  time: string;
  notes: string;
}

/**
 * Formats booking data and constructs a direct WhatsApp message URL.
 * @param formData The collected form details.
 * @returns The final w.me URL string.
 */
export function generateWhatsAppLink(formData: BookingFormData): string {
  const waNumber = "12125550190"; // Receptive salon office contact
  const waText = `Hello Glam & Glow, I would like to reserve a session:
• Name: ${formData.name}
• Contact: ${formData.phone} (${formData.email})
• Service: ${formData.service}
• Stylist: ${formData.stylist}
• Date: ${formData.date} at ${formData.time}
• Notes: ${formData.notes || "None"}`;

  const encodedText = encodeURIComponent(waText);
  return `https://wa.me/${waNumber}?text=${encodedText}`;
}
