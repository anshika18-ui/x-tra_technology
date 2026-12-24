/**
 * Everything the business is likely to edit lives in this file: contact
 * details, solutions, brands, the connected office and enquiry topics.
 * Change it, run `npm run build`, and upload the new `out` folder.
 */

export const company = {
  name: "X-Tra Technology",
  /** Other ways people write the name, for search engines. */
  otherNames: ["Xtra Technology", "Xtra Tech"],
  city: "Dehradun, Uttarakhand",
  contactPerson: "Manoj Kr. Upadhyay",
  phone: { display: "+91 95577 91015", href: "tel:+919557791015" },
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

export type Solution = {
  /** Also the shareable link: /#laptops-desktops */
  slug: SolutionSlug;
  name: string;
  /** Short name for the bar above the solutions. */
  short: string;
  summary: string;
  /** What is supplied. `text` stays folded away until someone asks for it. */
  items: { name: string; text: string; topic: string }[];
  /** Describes the picture for people who cannot see it. */
  image: string;
};

export const solutions: Solution[] = [
  {
    slug: "laptops-desktops",
    name: "Laptops & desktops",
    short: "Computers",
    summary:
      "Dell computers for every person and every desk, set up and ready.",
    image: "A desktop computer, monitor, keyboard and laptop",
    items: [
      {
        name: "Laptops",
        text: "For people who move between desks, meetings and home.",
        topic: "Laptops",
      },
      {
        name: "Desktops",
        text: "For fixed workstations, front desks and computer labs.",
        topic: "Desktops",
      },
    ],
  },
  {
    slug: "servers-storage",
    name: "Servers & storage",
    short: "Servers",
    summary: "Dell servers that give shared files and applications one home.",
    image: "A stack of rack servers with one pulled forward",
    items: [
      {
        name: "Servers",
        text: "Run accounting, billing and other applications your team shares.",
        topic: "Servers",
      },
      {
        name: "Storage",
        text: "Keep files in one place, with space to add more later.",
        topic: "Storage",
      },
    ],
  },
  {
    slug: "networking-fibre",
    name: "Networking & fibre",
    short: "Networking",
    summary: "Switches, fibre and cabling that reach every desk and device.",
    image: "Two network switches joined by blue and white cables",
    items: [
      {
        name: "Office networks",
        text: "Switches and cabling that reach every desk and shared device.",
        topic: "Office network",
      },
      {
        name: "Fibre links",
        text: "For longer runs, such as between floors or buildings.",
        topic: "Fibre links",
      },
      {
        name: "Cables & connectors",
        text: "Supplied for new work or to extend what you already have.",
        topic: "Cables & connectors",
      },
    ],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    short: "Cybersecurity",
    summary: "Protection where the internet enters, and on every computer.",
    image: "A firewall connected to the network, beside a laptop",
    items: [
      {
        name: "Firewalls",
        text: "Fortinet and Sophos appliances that sit between your office and the internet.",
        topic: "Firewalls",
      },
      {
        name: "Antivirus & endpoint protection",
        text: "Trend Micro antivirus and endpoint security, installed on each computer.",
        topic: "Endpoint protection",
      },
      {
        name: "Monitoring & response",
        text: "For larger IT teams: tools that collect security alerts (SIEM) and help automate the response (SOAR).",
        topic: "Security monitoring & response",
      },
    ],
  },
  {
    slug: "printing-scanning",
    name: "Printing & scanning",
    short: "Printing",
    summary: "Epson and Brother machines that print, scan and copy.",
    image: "A multifunction printer with paper in its trays",
    items: [
      {
        name: "Printers",
        text: "Epson and Brother, for a single desk or a shared corner.",
        topic: "Printers",
      },
      {
        name: "Multifunction devices",
        text: "One Epson or Brother machine that prints, scans and copies for a whole team.",
        topic: "Multifunction devices",
      },
      {
        name: "Scanners",
        text: "Epson scanners for turning paper records into files.",
        topic: "Scanners",
      },
    ],
  },
  {
    slug: "meeting-rooms",
    name: "Meeting rooms & displays",
    short: "Meeting rooms",
    summary: "Screens, cameras and sound, planned as one system.",
    image: "A large meeting room display with a camera and speaker bar",
    items: [
      {
        name: "Video conferencing",
        text: "Cameras, microphones and speakers matched to the size of the room.",
        topic: "Video conferencing",
      },
      {
        name: "Boardrooms",
        text: "Screens, sound and connections planned together.",
        topic: "Boardroom",
      },
      {
        name: "Video walls & large displays",
        text: "For receptions, control rooms and auditoriums.",
        topic: "Video walls & displays",
      },
      {
        name: "Projectors & interactive boards",
        text: "Projectors, interactive whiteboards and touch panels for teaching and presenting.",
        topic: "Projectors & interactive boards",
      },
    ],
  },
];

export type Device =
  | "firewall"
  | "switch"
  | "server"
  | "laptop"
  | "monitor"
  | "printer"
  | "meeting";

/**
 * The connected office, one connection at a time. `devices` light up at that
 * step; the label is a link to the matching solution.
 */
export const officeSteps: {
  title: string;
  text: string;
  devices: { id: Device; label?: string; solution?: SolutionSlug }[];
}[] = [
  {
    title: "The internet arrives",
    text: "A firewall checks what comes in and what goes out.",
    devices: [{ id: "firewall", label: "Firewall", solution: "cybersecurity" }],
  },
  {
    title: "One switch shares it",
    text: "Every desk, printer and room gets its own wired connection.",
    devices: [{ id: "switch", label: "Switch", solution: "networking-fibre" }],
  },
  {
    title: "Files get one home",
    text: "A server keeps shared files and applications in one place.",
    devices: [{ id: "server", label: "Server", solution: "servers-storage" }],
  },
  {
    title: "People get to work",
    text: "Computers and printers join the same protected network.",
    devices: [
      { id: "laptop" },
      { id: "monitor", label: "Computers", solution: "laptops-desktops" },
      { id: "printer", label: "Printer", solution: "printing-scanning" },
    ],
  },
  {
    title: "Rooms join the call",
    text: "Screen, camera and sound run on the same network.",
    devices: [
      { id: "meeting", label: "Meeting room", solution: "meeting-rooms" },
    ],
  },
];

export type BrandProduct = {
  label: string;
  solution: SolutionSlug;
  /** Used as the enquiry topic and in "Ask about …". */
  topic: string;
};
export const brands: {
  name: string;
  products: BrandProduct[];
}[] = [
  {
    name: "Dell Technologies",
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
  other: "Something else",
} as const;

/** Options in the enquiry form, built from the lists above. */
export const topicGroups: { label: string; options: string[] }[] = [
  { label: "Start here", options: [topics.help, topics.office] },
  ...solutions.map((s) => ({
    label: s.name,
    options: [
      s.name,
      ...s.items.map((item) => item.topic),
      ...brands.flatMap((b) =>
        b.products.filter((p) => p.solution === s.slug).map((p) => p.topic)
      ),
    ],
  })),
  { label: "Anything else", options: [topics.other] },
];

export const processSteps = [
  {
    name: "Discuss requirements",
    text: "What you need, for how many people, and what you already have.",
  },
  {
    name: "Design and propose",
    text: "A setup that fits, with every item listed in a proposal.",
  },
  {
    name: "Supply and install",
    text: "We bring it, connect it and get it working together.",
  },
  {
    name: "Assist and train",
    text: "On-site help and training, so your team is confident using it.",
  },
];

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://xtratechnology.com";

/**
 * Leave empty to use the email-draft form. Set to "/api/enquiry.php" once the
 * optional mail handler is installed and tested (see README).
 */
export const enquiryEndpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "";
