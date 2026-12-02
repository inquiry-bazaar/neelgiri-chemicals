
export const FOUNDED = 2004;

export const yearsInBusiness = () => new Date().getFullYear() - FOUNDED;

export const company = {
  name: "Guruji Colours Enterprises",
  shortName: "Guruji Colours Enterprises",
  tagline: "Delivering Quality. Driving Innovation. Building Trust.",
  founded: FOUNDED,

  phone: "+91 80482 66392",
  phoneHref: "+918048266392",
  phoneAlt: "+91 80482 66392",
  phoneAltHref: "+918048266392",

  whatsapp: "918048266392",
  whatsappText: "Hello, I would like to know more about your chemical products.",

  email: "gurujicolors@gmail.com",

  address: "Guruji Colours Enterprises, Motilal Road, Block B, Adarsh Nagar, New Delhi, Delhi 110033, India",
  addressShort: "Adarsh Nagar, New Delhi",
mapQuery: "Guruji Colours Enterprises, Motilal Road, Block B, Adarsh Nagar, New Delhi, Delhi 110033, India",

  gst: "07ABKCS9239D1Z1",

  website: "https://www.gurujicolours.com/",
  indiamart: "https://www.indiamart.com/surya-min-chem/profile.html",

  socials: {
    facebook: "https://www.facebook.com/sharer.php?u=https://www.gurujicolours.com/",
    youtube: "https://twitter.com/share?url=https://www.gurujicolours.com/",
    linkedin: "https://www.linkedin.com/cws/share?url=https://www.gurujicolours.com/",
  },
};

export const industries = [
  "Paint",
  "Ink and Coating",
  "Plastic Compound and Masterbatches",
  "Hot Melt Road Marking Paint",
  "Road Construction and Infrastructure",
  "Road Marking Machines & Equipment",
  "Adhesive and Sealants",
  "Gum Adhesive and Sealants",
  "Hot Melt Adhesive",
  "Rubber and Conveyor Belts",
  "Footwear",
  "Brake Lining",
  "Ceramic",
  "Lubricants, Agriculture & Pesticides",
  "Water Treatment Chemicals",
];

export const whatsappLink = (text = company.whatsappText) =>
  `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
