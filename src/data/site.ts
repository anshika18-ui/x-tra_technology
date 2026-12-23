/**
 * Everything the business is likely to edit lives in this file: contact
 * details, solutions, brands, the example setup and enquiry topics.
 * Change it, run `npm run build`, and upload the new `out` folder.
 */

export const company = {
  name: "X-Tra Technology",
  city: "Dehradun, Uttarakhand",
  contactPerson: "Manoj Kr. Upadhyay",
  phone: { display: "+91 95577 91015", href: "tel:+919557791015" },
  altPhone: { display: "+91 97610 47129", href: "tel:+919761047129" },
  email: "sales@xtratechnology.com",
  altEmail: "xtratechddn@gmail.com",
  address: {
    street: "Shop No. 33, 2nd Floor, Friends Plaza, 75 A, Rajpur Road",
    city: "Dehradun",
    region: "Uttarakhand",
    postcode: "248001",
    country: "India",
  },
} as const;

export const fullAddress = `${company.address.street}, ${company.address.city}, ${company.address.region} ${company.address.postcode}, ${company.address.country}`;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${company.name}, ${fullAddress}`
)}`;

export type SolutionSlug =
  | "laptops-desktops"
  | "servers-storage"
  | "networking-fibre"
  | "cybersecurity"
  | "printing-scanning"
  | "meeting-rooms";

export type Enquiry = { label: string; topic: string };

export type Solution = {
  /** Also the shareable link: /#laptops-desktops */
  slug: SolutionSlug;
  name: string;
  summary: string;
  intro: string;
  /** What is supplied, in the buyer's words. */
  items: { name: string; text: string }[];
  /** Leave empty to hide the line. */
  brands: string[];
  enquiries: Enquiry[];
};

export const solutions: Solution[] = [
  {
    slug: "laptops-desktops",
    name: "Laptops & desktops",
    summary:
      "Dell business laptops and desktop computers for individuals and teams.",
    intro:
      "Tell us how many people need a computer and what they do all day. We will suggest suitable models, then supply them and set them up.",
    items: [
      {
        name: "Laptops",
        text: "For people who move between desks, meetings and home.",
      },
      {
        name: "Desktops",
        text: "For fixed workstations, front desks and computer labs.",
      },
    ],
    brands: ["Dell Technologies"],
    enquiries: [
      { label: "Ask about laptops", topic: "Laptops" },
      { label: "Ask about desktops", topic: "Desktops" },
    ],
  },
  {
    slug: "servers-storage",
    name: "Servers & storage",
    summary:
      "Dell servers and storage for shared files and business applications.",
    intro:
      "A server is a central computer that everyone in the office can rely on. Storage gives your shared files one organised home instead of many separate laptops.",
    items: [
      {
        name: "Servers",
        text: "Run accounting, billing and other applications your team shares.",
      },
      {
        name: "Storage",
        text: "Keep files in one place, with space to add more later.",
      },
    ],
    brands: ["Dell Technologies"],
    enquiries: [
      { label: "Ask about servers", topic: "Servers" },
      { label: "Ask about storage", topic: "Storage" },
    ],
  },
  {
    slug: "networking-fibre",
    name: "Networking & fibre",
    summary: "Office networks, fibre links, cabling and connectors.",
    intro:
      "The network joins your computers, printers and internet connection. Good cabling is easy to forget, and that is the point of it.",
    items: [
      {
        name: "Office networks",
        text: "Switches and cabling that reach every desk and shared device.",
      },
      {
        name: "Fibre links",
        text: "For longer runs, such as between floors or buildings.",
      },
      {
        name: "Cables & connectors",
        text: "Supplied for new work or to extend what you already have.",
      },
    ],
    brands: ["D-Link"],
    enquiries: [
      { label: "Ask about an office network", topic: "Office network" },
      { label: "Ask about fibre and cabling", topic: "Fibre & cabling" },
    ],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    summary:
      "Trend Micro protection for devices. Fortinet and Sophos firewalls for networks.",
    intro:
      "A firewall helps control what enters and leaves your network. Endpoint protection helps keep individual laptops and desktops safe. Most offices need both.",
    items: [
      {
        name: "Firewalls",
        text: "Fortinet and Sophos appliances that sit between your office and the internet.",
      },
      {
        name: "Endpoint protection",
        text: "Trend Micro antivirus and endpoint security, installed on each computer.",
      },
      {
        name: "Monitoring & response",
        text: "For larger IT teams, tools that collect security alerts (SIEM) and help automate the response (SOAR).",
      },
    ],
    brands: ["Trend Micro", "Fortinet", "Sophos"],
    enquiries: [
      { label: "Ask about firewalls", topic: "Firewalls" },
      { label: "Ask about endpoint protection", topic: "Endpoint protection" },
    ],
  },
  {
    slug: "printing-scanning",
    name: "Printing & scanning",
    summary:
      "Epson printers, scanners and multifunction devices. Brother printers and multifunction devices.",
    intro:
      "A multifunction device combines tasks such as printing, scanning and copying, so one machine can serve a whole team. Tell us roughly how much you print and we will help you choose.",
    items: [
      {
        name: "Printers",
        text: "Epson and Brother, for a single desk or a shared corner.",
      },
      {
        name: "Multifunction devices",
        text: "Epson and Brother machines that print, scan and copy.",
      },
      {
        name: "Scanners",
        text: "Epson scanners for turning paper records into files.",
      },
    ],
    brands: ["Epson", "Brother"],
    enquiries: [
      { label: "Ask about printers", topic: "Printers" },
      { label: "Ask about scanners", topic: "Scanners" },
    ],
  },
  {
    slug: "meeting-rooms",
    name: "Meeting rooms & video walls",
    summary:
      "Video conferencing, boardrooms, large displays, projectors and interactive panels.",
    intro:
      "We bring the screen, camera, microphones and speakers together so that people in the room and people on the call can see and hear each other.",
    items: [
      {
        name: "Audio & video conferencing",
        text: "Cameras, microphones and speakers matched to the size of the room.",
      },
      {
        name: "Boardroom integration",
        text: "Screens, sound and connections planned as one system.",
      },
      {
        name: "Video walls & large displays",
        text: "For receptions, control rooms and auditoriums.",
      },
      {
        name: "Projectors & interactive boards",
        text: "Projectors, interactive whiteboards and touch panels for teaching and presenting.",
      },
    ],
    brands: [],
    enquiries: [
      { label: "Ask about video conferencing", topic: "Video conferencing" },
      { label: "Ask about displays", topic: "Video walls & displays" },
    ],
  },
];

/** The four labelled controls on the office illustration. */
export const sceneAreas = [
  { id: "computers", label: "Computers", solution: "laptops-desktops" },
  { id: "network", label: "Network", solution: "networking-fibre" },
  { id: "printing", label: "Printing", solution: "printing-scanning" },
  { id: "meeting", label: "Meeting rooms", solution: "meeting-rooms" },
] as const satisfies { id: string; label: string; solution: SolutionSlug }[];

export type BrandProduct = {
  label: string;
  solution: SolutionSlug;
  /** Used as the enquiry topic and in "Ask about …". */
  topic: string;
};
export const brands: {
  name: string;
  /** The brand's own colour, used as an accent on its tile. */
  color: string;
  products: BrandProduct[];
}[] = [
  {
    name: "Dell Technologies",
    color: "#007db8",
    products: [
      {
        label: "Laptops & desktops",
        solution: "laptops-desktops",
        topic: "Dell laptops & desktops",
      },
      {
        label: "Servers & storage",
        solution: "servers-storage",
        topic: "Dell servers & storage",
      },
    ],
  },
  {
    name: "Fortinet",
    color: "#da291c",
    products: [
      {
        label: "Firewalls",
        solution: "cybersecurity",
        topic: "Fortinet firewalls",
      },
    ],
  },
  {
    name: "Sophos",
    color: "#2006f7",
    products: [
      {
        label: "Firewalls",
        solution: "cybersecurity",
        topic: "Sophos firewalls",
      },
    ],
  },
  {
    name: "Trend Micro",
    color: "#d71920",
    products: [
      {
        label: "Antivirus & endpoint security",
        solution: "cybersecurity",
        topic: "Trend Micro endpoint security",
      },
    ],
  },
  {
    name: "Epson",
    color: "#003399",
    products: [
      {
        label: "Printers & multifunction",
        solution: "printing-scanning",
        topic: "Epson printers & multifunction devices",
      },
      {
        label: "Scanners",
        solution: "printing-scanning",
        topic: "Epson scanners",
      },
    ],
  },
  {
    name: "Brother",
    color: "#1535a3",
    products: [
      {
        label: "Printers & multifunction",
        solution: "printing-scanning",
        topic: "Brother printers & multifunction devices",
      },
    ],
  },
];
export const otherBrands = "D-Link, Zscaler and Delta";

export const topics = {
  help: "Help me choose",
  office: "Complete office setup",
  physicalSecurity: "CCTV & physical security",
  other: "Something else",
} as const;

/** Options in the enquiry form, built from the lists above. */
export const topicGroups: { label: string; options: string[] }[] = [
  { label: "Start here", options: [topics.help, topics.office] },
  ...solutions.map((s) => ({
    label: s.name,
    options: [
      s.name,
      ...s.enquiries.map((e) => e.topic),
      ...brands.flatMap((b) =>
        b.products.filter((p) => p.solution === s.slug).map((p) => p.topic)
      ),
    ],
  })),
  { label: "Also available", options: [topics.physicalSecurity, topics.other] },
];

export const processSteps = [
  {
    name: "Discuss requirements",
    text: "What you need, how many people it is for and what you already have.",
  },
  {
    name: "Design and propose",
    text: "A setup that fits the space, with the equipment listed in a proposal.",
  },
  {
    name: "Supply and install",
    text: "We bring the equipment, connect it and get it working together.",
  },
  {
    name: "Assist and train",
    text: "On-site assistance and training, so your team can use it with confidence.",
  },
];

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.xtratechnology.com";

/**
 * Leave empty to use the email-draft form. Set to "/api/enquiry.php" once the
 * optional mail handler is installed and tested (see README).
 */
export const enquiryEndpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "";
