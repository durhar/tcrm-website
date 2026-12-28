// Wording for every page except the home page.
// Anything marked `placeholder` still needs real content from the church.

export const about = {
  pastor: "Theresa Inniss",
  vision: {
    title: "Our Vision",
    quote: "Building Lives One At A Time",
    text: [
      "Through preaching and teaching the Word of God, we help individuals to experience God’s deep love for them and who they are in Jesus Christ, and that they can fulfill their God-given purpose and live a victorious life in their covenant rights and privileges.",
      "As believers become rooted, grounded and established in the Word of God, they reach out and teach others the principles of God’s Word.",
    ],
  },
  faith: {
    title: "What We Believe",
    subtitle: "Statement of Faith",
    beliefs: [
      "We believe in one God: Father, Son and Holy Spirit, Creator of all things.",
      "We believe the Bible in its entirety is the inspired Word of God and the infallible rule of faith and conduct.",
      "We believe that the Lord Jesus Christ, the only begotten Son of God, was conceived of the Holy Spirit, born of the Virgin Mary, was crucified, died, was buried, was resurrected, ascended into heaven and is now seated at the right hand of God the Father and is true God and true man.",
      "We believe in personal salvation of believers through the shed blood of Jesus Christ.",
      "We believe in sanctification through the Word of God and by the Holy Spirit, and we believe in personal holiness, purity of heart and life.",
      "We believe in divine healing, through faith in the Name of Jesus Christ, and that healing is included in Christ’s finished work on the cross.",
      "We believe in the resurrection of the dead, the eternal happiness of the saved, and the eternal punishment of the lost.",
      "We believe in water baptism, in the Baptism in the Holy Spirit as distinct from the New Birth, in speaking with tongues as the Spirit of God gives utterance (Acts 2:4), in the gifts of the Spirit, and the evidence of the fruit of the Spirit. God’s Word shows that all these are available to those who believe in Jesus Christ.",
      "We believe in the Christian’s hope of the soon coming and personal return of the Lord Jesus Christ.",
    ],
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
    { label: "Place", value: "On Zoom" },
  ],
  topic: "We are studying Ephesians",
  topicText: "Ephesians is Paul's letter about God's grace, unity in the church and living out our faith each day.",
};
