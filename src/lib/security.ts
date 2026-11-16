import { z } from 'zod';
import DOMPurify from 'isomorphic-dompurify';

/**
 * Strict Zod validation schemas for Swastik Cab inquiries, bookings and user input.
 * Protects against Injection attacks, XSS, malicious payload sizing, and parameter tampering.
 */

// Phone number regex strictly enforcing valid Indian 10-digit mobile numbers (starting 6-9)
export const IndianPhoneRegex = /^[6-9]\d{9}$/;

export const sanitizeString = (raw: string, maxLength = 300): string => {
  if (!raw || typeof raw !== 'string') return '';
  // 1. DOMPurify strips any script, iframe, or executable HTML tags
  const sanitized = DOMPurify.sanitize(raw, { ALLOWED_TAGS: [] }).trim();
  // 2. Clamp string length to prevent buffer/payload bloat
  return sanitized.slice(0, maxLength);
};

export const BookingInquirySchema = z.object({
  fullName: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters.' })
    .max(80, { message: 'Name cannot exceed 80 characters.' })
    .transform((val) => sanitizeString(val, 80)),
  
  phone: z
    .string()
    .transform((val) => val.replace(/[\s\-\+]/g, '').replace(/^91/, ''))
    .refine((val) => IndianPhoneRegex.test(val), {
      message: 'Please provide a valid 10-digit Indian mobile number.',
    }),

  pickupLocation: z
    .string()
    .min(3, { message: 'Pickup location must be at least 3 characters.' })
    .max(120, { message: 'Pickup location is too long.' })
    .transform((val) => sanitizeString(val, 120)),

  dropLocation: z
    .string()
    .min(3, { message: 'Drop destination must be at least 3 characters.' })
    .max(120, { message: 'Drop destination is too long.' })
    .transform((val) => sanitizeString(val, 120)),

  vehicleType: z
    .enum(['Sedan (Dzire)', 'SUV (Ertiga)', 'Kia Carens (7 Seater)', 'Innova Crysta', 'Tempo Traveller', 'Any Available'])
    .default('Any Available'),

  travelDate: z
    .string()
    .max(30)
    .optional()
    .transform((val) => (val ? sanitizeString(val, 30) : '')),

  honeypot: z
    .string()
    .max(0, { message: 'Automated bot detected.' })
    .optional(),
});

export type BookingInquiryInput = z.infer<typeof BookingInquirySchema>;

/**
 * Helper to build safe WhatsApp redirect URLs with strictly sanitized inputs.
 */
export const buildSafeWhatsAppPayload = (data: BookingInquiryInput, recipientPhone = '919173307039'): string => {
  const cleanName = sanitizeString(data.fullName, 60);
  const cleanPhone = data.phone;
  const cleanPickup = sanitizeString(data.pickupLocation, 80);
  const cleanDrop = sanitizeString(data.dropLocation, 80);
  const cleanVehicle = data.vehicleType;
  const cleanDate = data.travelDate || 'Earliest available';

  const message = `Hello Swastik Cab Dispatch,
I would like to inquire about a cab booking:
• Name: ${cleanName}
• Phone: +91 ${cleanPhone}
• Pickup: ${cleanPickup}
• Destination: ${cleanDrop}
• Vehicle: ${cleanVehicle}
• Travel Date: ${cleanDate}

Please confirm fare and chauffeur availability.`;

  return `https://wa.me/${recipientPhone}?text=${encodeURIComponent(message)}`;
};
