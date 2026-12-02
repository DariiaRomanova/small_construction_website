/** An explicitly confirmed international number, with digits and no '+'. */
export function getWhatsAppUrl(number: string | null): string | null {
  return number && /^[1-9]\d{6,14}$/.test(number)
    ? `https://wa.me/${number}`
    : null;
}
