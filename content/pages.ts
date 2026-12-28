// Wording for every page except the home page.
// Anything marked `placeholder` still needs real content from the church.

export const about = {
  beliefs: [
    { title: "Jesus is the answer", text: "We believe Jesus is the answer to life’s challenges." },
    { title: "God’s Word is alive", text: "We believe God’s Word is alive and active." },
    { title: "Everyone belongs", text: "We are multicultural and non-denominational, and you are welcome here." },
  ],
  pastor: {
    name: "Theresa Inniss",
    text: "A short introduction to Pastor Theresa will go here: their story, their heart for the church and what they love about Oshawa.",
    placeholder: true,
  },
};

export const ministries = [
  { icon: "prayer", title: "Prayer", text: "We pray together through the week, by Zoom or phone.", link: "Send a prayer request", href: "#prayer-request" },
  { icon: "children", title: "Kids", text: "Sunday School every week, and Kids Prayer by Zoom or phone.", link: "See Sunday School", href: "/sunday-school" },
  { icon: "outreach", title: "Outreach", text: "Sharing God’s love in the local church, the community and abroad.", link: "Volunteer with us", href: "#volunteer" },
  { icon: "training", title: "Leadership Training", text: "Helping people discover their gifts and grow in serving others.", link: "Ask about training", href: "/contact" },
] as const;

export const volunteer = {
  title: "Volunteer at the church",
  text: "If you want to volunteer at the church, reach out to us. Tell us a little about yourself and we will be in touch.",
  areas: ["Welcoming people on Sundays", "Sunday School", "Worship and music", "Prayer", "Community outreach"],
  placeholder: true,
};

// To add an event, copy one line and change it. Past events disappear by themselves.
// date is year-month-day.
export type ChurchEvent = { date: string; title: string; time: string; place: string; text: string; placeholder?: boolean };
export const events: ChurchEvent[] = [
  { date: "2027-01-03", title: "Communion Sunday", time: "10:30 AM to 12:00 PM", place: "At the church", text: "Join us for communion during our Sunday service." },
  { date: "2027-02-14", title: "Family Sunday", time: "10:30 AM to 12:00 PM", place: "At the church", text: "An example of how an event looks. Replace it with your own.", placeholder: true },
  { date: "2027-03-28", title: "Easter Sunday", time: "10:30 AM to 12:00 PM", place: "At the church", text: "Celebrate the resurrection with us. The time is still to be confirmed.", placeholder: true },
];

export const sundayService = {
  expect: [
    { icon: "welcome", title: "A warm welcome", text: "Someone will greet you at the door and help you find a seat." },
    { icon: "music", title: "Worship", text: "We sing together. Join in, or simply listen." },
    { icon: "book", title: "A message from the Bible", text: "Practical teaching from God’s Word for everyday life." },
    { icon: "prayer", title: "Prayer for your needs", text: "If you would like someone to pray with you, just ask." },
  ] as const,
  faq: [
    { q: "What should I wear?", a: "Come as you are. There is no dress code.", placeholder: true },
    { q: "Is there a kids program?", a: "Yes. Sunday School runs from 11:30 AM to 12:00 PM, during the last part of the service.", placeholder: false },
    { q: "How long is the service?", a: "About an hour and a half, from 10:30 AM to 12:00 PM.", placeholder: false },
    { q: "Is parking available?", a: "Parking details will go here.", placeholder: true },
  ],
};

export const sundaySchool = {
  groups: [
    { icon: "lamb", name: "Little Lambs", ages: "Ages 3 to 5", text: "Bible stories, songs and simple crafts." },
    { icon: "star", name: "Juniors", ages: "Ages 6 to 11", text: "Exploring the Bible through stories, questions and activities." },
    { icon: "flame", name: "Teens", ages: "Ages 12 to 17", text: "Honest conversation about faith and everyday life." },
  ] as const,
  learn: [
    "That God loves them and knows them by name",
    "The big stories of the Bible, from creation to the early church",
    "How to pray in their own words",
    "How to be kind, forgive and serve others",
  ],
};

export const bibleStudy = {
  details: [
    { label: "Day", value: "To be announced" },
    { label: "Time", value: "To be announced" },
    { label: "Place", value: "To be announced" },
  ],
  topic: "Our current study topic",
  topicText: "A sentence or two about what the group is reading now will go here.",
};
