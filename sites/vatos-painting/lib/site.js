export const SITE_PATH = "/sites/vatos-painting";

export const BUSINESS = {
  name: "Vatos Painting",
  legalName: "Vatos Painting LLC",
  owner: "Cesar Perez",
  tagline: "Transforming spaces with precision and passion.",
  phone: "(661) 805-4663",
  phoneHref: "tel:+16618054663",
  email: "",
  street: "10207 Verpolo Way",
  city: "Bakersfield, CA 93312",
  address: "10207 Verpolo Way, Bakersfield, CA 93312",
  hours: "Mon - Fri, 9:00am - 6:00pm",
  license: "CA C-33 Painting & Decorating",
  rating: "5.0",
  reviewCount: 94,
  facebook: "https://www.facebook.com/vatospainting/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Vatos+Painting+10207+Verpolo+Way+Bakersfield+CA+93312",
};

export const REVIEW_LINK =
  "https://www.google.com/maps/search/?api=1&query=Vatos+Painting+Bakersfield+CA";

export const IMAGES = {
  hero: `${SITE_PATH}/media/hero.webp`,
  interior: `${SITE_PATH}/media/interior.webp`,
  cabinets: `${SITE_PATH}/media/cabinets.webp`,
  exterior: `${SITE_PATH}/media/exterior.webp`,
  ceiling: `${SITE_PATH}/media/ceiling.webp`,
  tools: `${SITE_PATH}/media/tools.webp`,
  // Branded card shown when the site link is shared in a message or post.
  share: `${SITE_PATH}/media/share.webp`,
};

export const SERVICES = [
  {
    id: "interior",
    title: "Interior painting",
    copy: "Walls, ceilings, trim, doors and full color changes. Furniture moved, floors covered, zero-VOC finishes on request.",
    image: IMAGES.interior,
  },
  {
    id: "exterior",
    title: "Exterior painting",
    copy: "Stucco, siding, fascia, shutters and garage doors. Washed, sealed and finished to hold up to the valley sun.",
    image: IMAGES.exterior,
  },
  {
    id: "cabinets",
    title: "Cabinet refinishing",
    copy: "Kitchens sprayed to a factory-smooth finish. Doors, drawers, boxes and hardware, without the cost of a remodel.",
    image: IMAGES.cabinets,
  },
];
