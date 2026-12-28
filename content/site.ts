// Every word, time and link on the site lives here.
// Anything marked `placeholder: true` still needs real content from the church.

export const church = {
  name: "Toronto Church on the Rock Ministries",
  short: "TCRM",
  street: "890 Simcoe Street South",
  city: "Oshawa, ON L1H 4K9",
  charityNumber: "837051259RR0001",
};

export const announcement = {
  show: true,
  text: "Join us this Sunday at 10:30 AM, in person or live on YouTube.",
  linkText: "Plan your visit",
  href: "#visit",
};

const channel = "https://www.youtube.com/@torontochurchontherock8867";
export const youtube = {
  channel,
  live: `${channel}/live`,
  subscribe: `${channel}?sub_confirmation=1`,
  // Plays the newest upload first.
  latestEmbed:
    "https://www.youtube.com/embed/videoseries?list=UULCi0Vpg6Lv5zOx4wHcEY2g",
};

const query = encodeURIComponent(`${church.street}, ${church.city}`);
export const map = {
  embed: `https://www.google.com/maps?q=${query}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${query}`,
};

// `built: false` links say "coming next" until that page exists.
export type NavLink = { label: string; href: string; built: boolean };
export const nav: NavLink[] = [
  { label: "Home", href: "#top", built: true },
  { label: "About Us", href: "/about", built: false },
  { label: "Ministries", href: "/ministries", built: false },
  { label: "Watch & Listen", href: "/watch", built: false },
  { label: "Events", href: "/events", built: false },
  { label: "Contact", href: "/contact", built: false },
];

export const hero = {
  title: "You Are Welcome Here",
  text: "Experience the warmth of Christian fellowship and a fresh awareness of God’s love for you.",
};

export const services = [
  { name: "Sunday Service", time: "10:30 AM to 12:00 PM" },
  { name: "Sunday School", time: "11:30 AM to 12:00 PM" },
];

export const welcome = {
  lead: "TCRM is a multicultural, non-denominational ministry spreading the fire of God’s love, presence and healing in the local church, the community and abroad.",
  text: "We believe Jesus is the answer to life’s challenges and that God’s Word is alive and active.",
};

export const features = [
  {
    icon: "church",
    title: "Sunday Service",
    text: "Worship together, hear a message from the Bible and receive prayer for your needs.",
    href: "/sunday-service",
  },
  {
    icon: "children",
    title: "Sunday School",
    text: "Children learn Bible stories and grow in faith with others their own age.",
    href: "/sunday-school",
  },
  {
    icon: "book",
    title: "Bible Study",
    text: "Open God’s Word in a small group, with room for questions and conversation.",
    href: "/bible-study",
  },
] as const;

// days: Sunday first.
export const schedule = [
  {
    name: "Daily Prayer Meeting",
    when: "Monday, Wednesday, Thursday and Friday",
    time: "10:00 to 11:00 AM",
    days: [0, 1, 0, 1, 1, 1, 0],
  },
  {
    name: "Tuesday Prayer Meeting",
    when: "Tuesdays",
    time: "7:00 to 8:30 PM",
    days: [0, 0, 1, 0, 0, 0, 0],
  },
  {
    name: "Kids Prayer",
    when: "Mondays and Thursdays",
    time: "6:00 to 6:30 PM",
    days: [0, 1, 0, 0, 1, 0, 0],
  },
];
export const joinByZoom = { href: "", placeholder: true };

export const verseOfTheDay = {
  text: "The verse for today will appear here.",
  reference: "Book 0:0",
  placeholder: true,
};
export const scripture = {
  text: "The grass withers, the flower fades, but the word of our God will stand forever.",
  reference: "Isaiah 40:8 (ESV)",
};

export const giving = {
  intro:
    "Your generosity keeps our doors open, our prayer lines running and our hands reaching into the community. Thank you for giving with a willing heart.",
  benevity: "https://causes.benevity.org/causes/124-837051259RR0001",
  canadaHelps:
    "https://www.canadahelps.org/en/charities/toronto-church-on-the-rock-ministries",
  etransfer: { email: "giving@example.com", placeholder: true },
};

export const radio = { url: "", placeholder: true };
