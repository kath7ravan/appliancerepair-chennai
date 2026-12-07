// Single source of truth for business facts. Change them here and every page updates.
export const business = {
  name: 'Appliance Repair Chennai',
  udyam: 'UDYAM-TN-02-0322272',
  phone: '+917448415515',
  phoneDisplay: '+91 74484 15515',
  // WhatsApp number in international format, digits only (same line as the phone, confirmed by the owner).
  whatsapp: '917448415515',
  email: 'care@appliancerepairchennai.com',
  address: 'No.35, 2nd Main Road, Sivasakthi Nagar, Madhavaram, Chennai 600060, Tamil Nadu',
  street: 'No.35, 2nd Main Road, Sivasakthi Nagar, Madhavaram',
  locality: 'Chennai',
  postalCode: '600060',
  region: 'Tamil Nadu',
  hours: '9:00 AM to 5:00 PM',
  hoursShort: 'Daily, 9 AM to 5 PM',
  hoursFull: 'Every day, 9:00 AM to 5:00 PM',
  openHour: 9,
  closeHour: 17,
  serviceArea: 'All areas in Chennai',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('No.35, 2nd Main Road, Sivasakthi Nagar, Madhavaram, Chennai 600060'),
} as const;

export const tel = `tel:${business.phone}`;
export const mailto = `mailto:${business.email}`;
export const waLink = (text = 'Hi, I need my washing machine repaired.') => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;

// Email with a line-break opportunity after the @, so it wraps cleanly on narrow phones.
export const emailWrapped = business.email.replace('@', '@<wbr />');
