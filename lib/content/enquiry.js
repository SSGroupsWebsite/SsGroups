// Contact form rules, shared by the browser (friendly errors) and the server (enforcement).
export const ENQUIRY_MAX = { name: 100, email: 150, phone: 30, company: 120, country: 80, product: 120, message: 2000 };

/** Keeps only the known fields, as trimmed strings of a limited length. */
export function cleanEnquiry(input) {
  return Object.fromEntries(
    Object.entries(ENQUIRY_MAX).map(([key, max]) => {
      const value = typeof input?.[key] === "string" ? input[key] : "";
      return [key, value.replace(/\u0000/g, "").trim().slice(0, max)];
    })
  );
}

export function enquiryErrors(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phone && !/^[0-9+()\-\s]{6,30}$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (v.message.trim().length < 10) e.message = "Please write at least 10 characters.";
  return e;
}
