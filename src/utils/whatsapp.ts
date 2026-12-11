/**
 * KRONOS Administration WhatsApp Notification Utility
 * Target Administrator Number: +91 8469339288 (wa.me/918469339288)
 */

export const WHATSAPP_TARGET_DISPLAY = '+91 8469339288';
export const WHATSAPP_TARGET_NUMBER = '918469339288';

export interface WhatsAppBookingPayload {
  id: string;
  serviceType: string;
  clientName: string;
  phone: string;
  email: string;
  timepiece: string;
  boutique: string;
  dateTime: string;
  notes?: string;
}

export function formatWhatsAppBookingMessage(
  booking: WhatsAppBookingPayload
): string {
  const notesText = booking.notes?.trim() ? booking.notes.trim() : 'None';

  return [
    '*KRONOS GENÈVE — NEW BOOKING*',
    `*Appointment ID:* ${booking.id}`,
    `*Service:* ${booking.serviceType}`,
    `*Client:* ${booking.clientName}`,
    `*Phone:* ${booking.phone}`,
    `*Email:* ${booking.email}`,
    `*Timepiece:* ${booking.timepiece}`,
    `*Boutique:* ${booking.boutique}`,
    `*Date & Time:* ${booking.dateTime}`,
    `*Notes:* ${notesText}`,
  ].join('\n');
}

export function buildWhatsAppBookingUrl(
  booking: WhatsAppBookingPayload
): string {
  const message = formatWhatsAppBookingMessage(booking);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_TARGET_NUMBER}?text=${encodedMessage}`;
}

export function sendWhatsAppBooking(booking: WhatsAppBookingPayload): string {
  const url = buildWhatsAppBookingUrl(booking);

  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return url;
}
