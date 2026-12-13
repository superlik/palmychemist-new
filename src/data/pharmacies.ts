export interface DayHours {
  days: string;
  times: string;
}

export interface Pharmacy {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  address: string;
  town: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  email: string;
  hours: DayHours[];
  closedPublicHolidays: boolean;
  featuredServices: string[];
  allServices: string[];
  mapsUrl: string;
  embedUrl: string;
  healthpointUrl: string;
  facebookUrl: string;
  reviewUrl: string;
  repeatOrderForm: string;
  bookingUrl?: string;
  chargePharmacist: string;
  note?: string;
  openingTimes: { start: number; end: number }[];
}

export const pharmacies: Pharmacy[] = [
  {
    slug: "grant-irvine",
    name: "Grant Irvine Pharmacy",
    shortName: "Grant Irvine",
    tagline: "Expert healthcare in the heart of Palmerston North.",
    description:
      "Providing expert healthcare in Palmerston North. Visit us for flu & vaccination services, fast repeat prescriptions, and Chinese speaking assistance. Walk-ins are welcome, though scheduled appointments take priority.",
    address: "552 Main Street, Palmerston North",
    town: "Palmerston North",
    phone: "06 357 8782",
    phoneHref: "tel:063578782",
    whatsapp: "https://wa.me/642040549960?text=I%20would%20like%20to%20order%20repeats%20for:%0AName:%20%0AAddress:%20",
    email: "grantirvinepharmacy@gmail.com",
    hours: [
      { days: "Monday – Friday", times: "9:00am – 5:00pm" },
      { days: "Public Holidays", times: "Closed" },
    ],
    closedPublicHolidays: true,
    featuredServices: [
      "Flu &amp; Vaccination",
      "Minor Ailments Service",
      "UTI (Urinary Tract Infection)",
      "Virtual Doctor Consult",
      "Blood Pressure",
    ],
    allServices: [
      "Flu &amp; Vaccination",
      "Minor Ailments Service",
      "UTI (Urinary Tract Infection)",
      "Virtual Doctor Consult",
      "Blood Pressure",
      "Sachet Rolls",
      "Blister Packs",
      "Shingles Vaccination",
      "Vit B12 Injection",
      "Emergency Contraceptive Pill (ECP)",
      "Pharmacist Only Medicines",
      "Smoking Cessation",
      "Erectile Dysfunction",
      "Maviret (Hepatitis C)",
      "Passport Photos",
      "Ear Piercing",
      "Opioid Substitution",
      "Needle Exchange",
      "Sharps Bin Service",
    ],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Grant+Irvine+Pharmacy+552+Main+Street+Palmerston+North",
    embedUrl:
      "https://www.google.com/maps/embed/v1/place?q=Grant+Irvine+Pharmacy+552+Main+Street+Palmerston+North",
    healthpointUrl: "https://www.healthpoint.co.nz/pharmacy/pharmacy/grant-irvine-pharmacy/",
    facebookUrl: "https://www.facebook.com/share/1DEFBus4we/",
    reviewUrl: "https://search.google.com/local/writereview?placeid=ChIJs0dPNeGyQW0RhFiLxNo5c94",
    repeatOrderForm:
      "https://docs.google.com/forms/d/e/1FAIpQLSfsJp8Q__kvo1u7S_rAnR780A41AN7awgqSRP5aKDF9vkiD2A/viewform",
    bookingUrl: "https://calendar.app.google/efrwZJdWs12bxkif8?ctz=Pacific/Auckland",
    chargePharmacist: "John",
    note: "中文服务 (Chinese Assistance) available",
    openingTimes: [{ start: 9, end: 17 }],
  },
  {
    slug: "pioneer",
    name: "Pioneer Pharmacy",
    shortName: "Pioneer",
    tagline: "Your local Pioneer Highway health hub.",
    description:
      "Your local Pioneer Highway health hub. Specialists in prescriptions, minor ailment advice, and vaccinations across Palmerston North. Walk-ins are welcome, though scheduled appointments take priority.",
    address: "746 Pioneer Highway, Palmerston North",
    town: "Palmerston North",
    phone: "06 357 6577",
    phoneHref: "tel:063576577",
    whatsapp: "https://wa.me/64220127085?text=I%20would%20like%20to%20order%20repeats%20for:%0AName:%20%0AAddress:%20",
    email: "pioneerprescription@gmail.com",
    hours: [
      { days: "Monday – Friday", times: "8:30am – 5:00pm" },
      { days: "Public Holidays", times: "Closed" },
    ],
    closedPublicHolidays: true,
    featuredServices: [
      "Flu Vaccination",
      "Minor Ailments Service",
      "UTI (Urinary Tract Infection)",
      "Blood Pressure",
    ],
    allServices: [
      "Flu Vaccination",
      "Minor Ailments Service",
      "UTI (Urinary Tract Infection)",
      "Blood Pressure",
      "Emergency Contraceptive Pill (ECP)",
      "Sachet Rolls",
      "Vit B12 Injection",
      "Pharmacist Only Medicines",
      "Smoking Cessation",
      "Erectile Dysfunction",
      "Opioid Substitution",
      "Sharps Bin Service",
    ],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Pioneer+Pharmacy+746+Pioneer+Highway+Palmerston+North",
    embedUrl:
      "https://www.google.com/maps/embed/v1/place?q=Pioneer+Pharmacy+746+Pioneer+Highway+Palmerston+North",
    healthpointUrl:
      "https://www.healthpoint.co.nz/pharmacy/pharmacy/vautier-pharmacy-pioneer-village/",
    facebookUrl: "https://www.facebook.com/palmychemist.pioneer",
    reviewUrl: "https://search.google.com/local/writereview?placeid=ChIJufVQ7TNNQG0R4ijeG1z3GfE",
    repeatOrderForm:
      "https://docs.google.com/forms/d/e/1FAIpQLSds3nR0LudWClVJvBtFktymxwA6rbwSp6Ec6ZLpXuvjUZH5bA/viewform",
    bookingUrl: "https://calendar.app.google/hBrL6ufEqKyv8GYq8?ctz=Pacific/Auckland",
    chargePharmacist: "Chi",
    openingTimes: [{ start: 8.5, end: 17 }],
  },
  {
    slug: "summerhill",
    name: "Summerhill Pharmacy",
    shortName: "Summerhill",
    tagline: "Comprehensive care in Summerhill.",
    description:
      "Comprehensive care in Summerhill. Offering whooping cough vaccinations, shingles vaccinations, and expert medicines management for the wider Palmerston North community.",
    address: "198 Ruapehu Drive, Palmerston North",
    town: "Palmerston North",
    phone: "06 355 8173",
    phoneHref: "tel:063558173",
    whatsapp: "https://wa.me/64226100171?text=I%20would%20like%20to%20order%20repeats%20for:%0AName:%20%0AAddress:%20",
    email: "summerhill.rx@gmail.com",
    hours: [
      { days: "Monday – Friday", times: "9:00am – 6:00pm" },
      { days: "Public Holidays", times: "Closed" },
    ],
    closedPublicHolidays: true,
    featuredServices: [
      "Whooping Cough (Boostrix)",
      "Meningococcal Vaccination",
      "Flu &amp; Vaccination",
      "Minor Ailments Service",
    ],
    allServices: [
      "Boostrix (Whooping Cough)",
      "Meningococcal Vaccination",
      "Flu &amp; Vaccination",
      "Minor Ailments Service",
      "UTI (Urinary Tract Infection)",
      "Emergency Contraceptive Pill (ECP)",
      "Sachet Rolls",
      "Blister Packs",
      "Shingles Vaccination",
      "Vit B12 Injection",
      "Pharmacist Only Medicines",
      "Smoking Cessation",
      "Erectile Dysfunction",
      "Maviret (Hepatitis C)",
      "Opioid Substitution",
      "Sharps Bin Service",
    ],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Summerhill+Pharmacy+198+Ruapehu+Drive+Palmerston+North",
    embedUrl:
      "https://www.google.com/maps/embed/v1/place?q=Summerhill+Pharmacy+198+Ruapehu+Drive+Palmerston+North",
    healthpointUrl:
      "https://www.healthpoint.co.nz/pharmacy/pharmacy/vautier-pharmacy-summerhill-village/",
    facebookUrl: "https://www.facebook.com/palmychemist.summerhill",
    reviewUrl: "https://search.google.com/local/writereview?placeid=ChIJ4XnbdYGyQW0RUEASh8mOB0Q",
    repeatOrderForm:
      "https://docs.google.com/forms/d/e/1FAIpQLSf5VyBqmPjj5UH4S9yD7_PYkekH655xzc0EwfoJrc9TcgFvqQ/viewform",
    bookingUrl: "https://www.picktime.com/d540903b-fbfa-4968-9c4b-691f971dd28a",
    chargePharmacist: "Mohamed",
    openingTimes: [{ start: 9, end: 18 }],
  },
  {
    slug: "gimbletts",
    name: "Gimbletts Pharmacy",
    shortName: "Gimbletts",
    tagline: "Foxton's community chemist.",
    description:
      "Foxton's community chemist. Open Saturday mornings for vaccination services, ECP, and local health advice for the Manawatū-Whanganui region.",
    address: "70 Main Street, Foxton",
    town: "Foxton",
    phone: "06 363 7080",
    phoneHref: "tel:063637080",
    whatsapp: "https://wa.me/64225298245?text=I%20would%20like%20to%20order%20repeats%20for:%0AName:%20%0AAddress:%20",
    email: "gimblettspharmacy@gmail.com",
    hours: [
      { days: "Monday – Friday", times: "8:35am – 5:15pm" },
      { days: "Saturday", times: "9:30am – 12:00pm" },
      { days: "Public Holidays", times: "Closed" },
    ],
    closedPublicHolidays: true,
    featuredServices: [
      "Sachet Rolls",
      "Blister Packs",
      "Flu &amp; Vaccination",
      "Minor Ailments Service",
      "Blood Pressure",
    ],
    allServices: [
      "Sachet Rolls",
      "Blister Packs",
      "Flu &amp; Vaccination",
      "Minor Ailments Service",
      "Blood Pressure",
      "UTI (Urinary Tract Infection)",
      "Virtual Doctor Consult",
      "Shingles Vaccination",
      "Warfarin Testing",
      "Shannon Depot Delivery",
      "Vit B12 Injection",
      "Emergency Contraceptive Pill (ECP)",
      "Pharmacist Only Medicines",
      "Smoking Cessation",
      "Erectile Dysfunction",
      "Maviret (Hepatitis C)",
      "Passport Photos",
      "Ear Piercing",
      "Opioid Substitution",
      "Needle Exchange",
      "Sharps Bin Service",
    ],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gimbletts+Pharmacy+70+Main+Street+Foxton",
    embedUrl:
      "https://www.google.com/maps/embed/v1/place?q=Gimbletts+Pharmacy+70+Main+Street+Foxton",
    healthpointUrl:
      "https://www.healthpoint.co.nz/pharmacy/pharmacy/gimbletts-pharmacy/",
    facebookUrl: "https://www.facebook.com/share/14c9zAR6dHc/",
    reviewUrl: "https://search.google.com/local/writereview?placeid=ChIJfUfM9BleQG0RXUq0b1O76X8",
    repeatOrderForm:
      "https://docs.google.com/forms/d/e/1FAIpQLSeK4_LaGYYeLMPz4EhZCbAVJs5VbmNwesGAZX0RO1U5HMeQzQ/viewform",
    bookingUrl: "https://calendar.app.google/BSyGvrMGChojuzdL8?ctz=Pacific/Auckland",
    chargePharmacist: "Philip",
    openingTimes: [{ start: 8.583333333333334, end: 17.25 }],
  },
];

export function getPharmacy(slug: string): Pharmacy | undefined {
  return pharmacies.find((p) => p.slug === slug);
}
