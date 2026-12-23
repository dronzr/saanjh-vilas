// Site-wide settings. Change these in one place.

// This is a sample hotel website made to show the kind of site Deepak Dohaiya
// builds. While SAMPLE_SITE is true, a banner says so, forms are not saved,
// and every contact button reaches Deepak instead of a hotel.
export const SAMPLE_SITE = true;

export const SITE_NAME = "Saanjh Vilas";

export const maker = {
  name: "Deepak Dohaiya",
  phoneDisplay: "+91 96301 54283",
  phoneHref: "tel:+919630154283",
  whatsappNumber: "919630154283",
  email: "deepakdohaiya2006@gmail.com",
};

// Contact details shown on the site. For a real hotel, put its own details here
// and set SAMPLE_SITE to false.
export const contact = SAMPLE_SITE
  ? {
      label: `Website by ${maker.name}`,
      phoneDisplay: maker.phoneDisplay,
      phoneHref: maker.phoneHref,
      whatsappNumber: maker.whatsappNumber,
      email: maker.email,
    }
  : {
      label: "Reservations",
      phoneDisplay: "",
      phoneHref: "",
      whatsappNumber: "",
      email: "",
    };

export function whatsappLink(message: string) {
  if (!contact.whatsappNumber) return "";
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Today's date as YYYY-MM-DD in the visitor's own time zone, for date pickers.
export function todayISO() {
  const d = new Date();
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 10);
}

// Phone numbers: 7 to 15 digits, with optional +, spaces, dashes or brackets.
export const PHONE_PATTERN = /^\+?[0-9\s\-()]{7,20}$/;
export function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return PHONE_PATTERN.test(value.trim()) && digits.length >= 7 && digits.length <= 15;
}
