export const cities = [
  { id: 1, name: "Noida", tagline: "Premium residential & commercial hub" },
  { id: 2, name: "Gurgaon", tagline: "Luxury living & corporate capital" },
  { id: 3, name: "Chandigarh", tagline: "Planned city with elite lifestyle" },
  {
    id: 4,
    name: "Almora",
    tagline: "Luxury hill homes in Uttarakhand",
  },
  {
    id: 5,
    name: "Dholera",
    tagline: "India’s first smart city investment hub",
  },
];

export const propertyTypes = [
  {
    name: "Residential",
    type: "residential",
    category: "apartment",
    image: "/img/proptype/resedential.jfif",
  },
  {
    name: "Commercial",
    type: "commercial",
    category: "retail",
    image: "/img/proptype/commercial.jfif",
  },
  {
    name: "Luxury Dome",
    image: "/img/proptype/dome.jfif", // keep same rule as you said
  },
  {
    name: "Villas",
    type: "villas",
    image: "/img/proptype/villa.jfif", // keep same rule as you said
  },
  {
    name: "Plots",
    type: "plots",
    image: "/img/proptype/plot.jfif",
  },
];

export const properties = [
  {
    id: 1,
    slug: "m3m-the-cullinan-noida",
    name: "M3M The Cullinan",
    city: "noida",
    type: "Residential",
    price: "₹5.98 Cr onwards",
    priceValue: 59800000,

    location: "Sector 94, Noida",
    images: [
      "/img/noida/n1m3m5.jfif",
      "/img/noida/n1m3m.png",
      "/img/noida/n1m3m2.png",
      "/img/noida/n1m3m3.png",
      "/img/noida/n1m3m4.png",
    ],
    videos: [],
    description:
      "Ultra-luxury residential apartments by M3M with skyline views.",
    configuration: {
      developer: "M3M",
      project: "M3M The Cullinan",
      rera: "UPRERAPRJ442214",
      bhk: "3, 4, 5 BHK",
      size: "3270 – 6220 sq.ft.",
      possession: "Apr 2028",
    },
    amenities: [
      "Swimming Pool",
      "Club House",
      "Basketball Court",
      "Badminton Court",
      "Gym",
    ],
    agent: {
      name: "PropKeys Consultant",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.5355,
      lng: 77.391,
    },
  },

  {
    id: 2,
    slug: "max-estate-128-noida",
    name: "Max Estate 128",
    city: "noida",
    type: "Residential",
    price: "₹5.86 Cr onwards",
    priceValue: 58600000,

    location: "Sector 128, Noida",
    images: [
      "/img/noida/n21.jpg",
      "/img/noida/n22.jpg",
      "/img/noida/n23.jpg",
      "/img/noida/n24.jpg",
      "/img/noida/n25.jpg",
    ],
    videos: [],
    description: "Premium residential apartments by Max Estates.",
    configuration: {
      developer: "Max Estate",
      project: "Max Estate 128",
      rera: "UPRERAPRJ446459",
      bhk: "4, 5 BHK",
      size: "2364 – 4613 sq.ft.",
      possession: "May 2028",
    },
    amenities: ["Badminton Court", "Party Lawn", "Community Hall", "Yoga"],
    agent: {
      name: "PropKeys Consultant",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.5355,
      lng: 77.391,
    },
  },

  {
    id: 3,
    slug: "fairfox-eon-noida",
    name: "Fairfox EON",
    city: "noida",
    type: "Commercial",
    price: "₹51.00 L onwards",
    priceValue: 5100000,

    location: "Sector 140A, Noida",
    images: [
      "/img/noida/n32.jfif",
      "/img/noida/n31.jfif",
      "/img/noida/n33.jfif",
      "/img/noida/n34.jfif",
    ],
    videos: [],
    description: "Modern office spaces and retail investment opportunity.",
    configuration: {
      developer: "Fairfox",
      project: "Fairfox EON",
      rera: "UPRERAPRJ211016",
      bhk: "Office Space",
      size: "465 sq.ft.",
      possession: "Dec 2025",
    },
    amenities: ["Lift", "Car Parking", "Paved Compound"],
    agent: {
      name: "Commercial Advisor",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.5085,
      lng: 77.4096,
    },
  },

  {
    id: 4,
    slug: "gygy-mentis-noida",
    name: "GYGY Mentis",
    city: "noida",
    type: "Commercial",
    price: "₹40 L onwards",
    priceValue: 4000000,

    location: "Sector 140, Noida",
    images: [
      "/img/noida/n41.png",
      "/img/noida/n42.png",
      "/img/noida/n43.png",
      "/img/noida/n44.png",
      "/img/noida/n45.png",
    ],
    videos: [],
    description: "High visibility commercial offices and shops.",
    configuration: {
      developer: "GYGY Group",
      project: "GYGY Mentis",
      rera: "UPRERAPRJ251909",
      bhk: "Office Space",
      size: "524 – 1925 sq.ft.",
      possession: "Mar 2028",
    },
    amenities: ["CCTV", "Yoga", "Rain Water Harvesting"],
    agent: {
      name: "Commercial Advisor",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
  },

  {
    id: 5,
    slug: "eureka-park-tata-noida",
    name: "Eureka Park by Tata",
    city: "noida",
    type: "Residential",
    price: "₹1.05 Cr onwards",
    priceValue: 10500000,

    location: "Sector 150, Noida",
    images: [
      "/img/noida/n51.jfif",
      "/img/noida/n52.jfif",
      "/img/noida/n53.jfif",
      "/img/noida/n54.jfif",
      "/img/noida/n55.jfif",
    ],
    videos: [],
    description: "Smart homes by Tata Value Homes with green spaces.",
    configuration: {
      developer: "Tata Value Homes",
      project: "Eureka Park",
      rera: "UPRERAPRJ5448",
      bhk: "2, 3 BHK",
      size: "647 – 783 sq.ft.",
      possession: "Jun 2024",
    },
    amenities: ["Swimming Pool", "Club House", "Gym", "Badminton Court"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.5355,
      lng: 77.391,
    },
  },

  {
    id: 6,
    slug: "eldeco-live-by-the-greens-noida",
    name: "Eldeco Live By The Greens",
    city: "noida",
    type: "Residential",
    price: "₹1.09 Cr onwards",
    priceValue: 10900000,

    location: "Sector 150, Noida",
    images: [
      "/img/noida/n61.jpg",
      "/img/noida/n62.jpg",
      "/img/noida/n63.jpg",
      "/img/noida/n64.jpg",
    ],
    videos: [],
    description:
      "Green living apartments with sports and recreational facilities.",
    configuration: {
      developer: "Eldeco Group",
      project: "Eldeco Live By The Greens",
      rera: "UPRERAPRJ15172",
      bhk: "2, 3 BHK",
      size: "1137 – 1404 sq.ft.",
      possession: "Jun 2025",
    },
    amenities: ["Skating Rink", "Badminton Court", "Tennis Court"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.5355,
      lng: 77.391,
    },
  },

  {
    id: 7,
    slug: "godrej-palm-retreat-noida",
    name: "Godrej Palm Retreat",
    city: "noida",
    type: "Residential",
    price: "₹1.14 Cr onwards",
    priceValue: 11400000,

    location: "Sector 150, Noida",
    images: [
      "/img/noida/n71.jpg",
      "/img/noida/n72.jpg",
      "/img/noida/n73.jpg",
      "/img/noida/n74.jpg",
      "/img/noida/n75.jpg",
    ],
    videos: [],
    description: "Luxury resort-style residences by Godrej Properties.",
    configuration: {
      developer: "Godrej Properties",
      project: "Godrej Palm Retreat",
      rera: "UPRERAPRJ745601",
      bhk: "1, 2, 3, 4 BHK",
      size: "721 – 2804 sq.ft.",
      possession: "Jun 2025",
    },
    amenities: ["Swimming Pool", "Golf Course", "Club House", "Gym"],
    agent: {
      name: "Luxury Advisor",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.5355,
      lng: 77.391,
    },
  },

  {
    id: 8,
    slug: "bhutani-city-center-150-noida",
    name: "Bhutani City Center 150",
    city: "noida",
    type: "Commercial",
    price: "₹24 L onwards",
    priceValue: 2400000,

    location: "Sector 150, Noida",
    images: [
      "/img/noida/n81.jpg",
      "/img/noida/n82.jpg",
      "/img/noida/n83.jpg",
      "/img/noida/n84.jpeg",
    ],
    videos: [],
    description: "High-street retail and commercial investment project.",
    configuration: {
      developer: "Bhutani Infra",
      project: "Bhutani City Center 150",
      rera: "UPRERAPRJ270081",
      bhk: "Retail / Office",
      size: "75 – 2957 sq.ft.",
      possession: "Dec 2023",
    },
    amenities: ["Food Court", "Lift", "Power Backup"],
    agent: {
      name: "Commercial Advisor",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.5355,
      lng: 77.391,
    },
  },

  {
    id: 9,
    slug: "bhutani-cyberthum-noida",
    name: "Bhutani Cyberthum",
    city: "noida",
    type: "Commercial",
    price: "₹29.00 L onwards",
    priceValue: 2900000,

    location: "Sector 140A, Noida",
    images: [
      "/img/noida/n91.jpg",
      "/img/noida/n92.jpg",
      "/img/noida/n93.jpg",
      "/img/noida/n94.jpg",
    ],
    videos: [],
    description: "Grade-A office spaces with iconic architecture.",
    configuration: {
      developer: "Bhutani Infra",
      project: "Bhutani Cyberthum",
      rera: "UPRERAPRJ674006",
      bhk: "Office Space",
      size: "67 – 100 sq.ft.",
      possession: "May 2023",
    },
    amenities: ["Business Lounge", "Security", "Lift"],
    agent: {
      name: "Commercial Advisor",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.5085,
      lng: 77.4096,
    },
  },

  {
    id: 10,
    slug: "crc-the-flagship-noida",
    name: "CRC The Flagship",
    city: "noida",
    type: "Commercial",
    price: "₹59 L onwards",
    priceValue: 5900000,

    location: "Sector 140A, Noida",
    images: [
      "/img/noida/n101.jpg",
      "/img/noida/n102.jpg",
      "/img/noida/n103.jpg",
      "/img/noida/n104.jpg",
    ],
    videos: [],
    description: "Premium commercial hub with shops and offices.",
    configuration: {
      developer: "CRC Group",
      project: "CRC The Flagship",
      rera: "UPRERAPRJ184164",
      bhk: "Shop / Office",
      size: "487 – 605 sq.ft.",
      possession: "Nov 2027",
    },
    amenities: ["Spa", "Gym", "Parking"],
    agent: {
      name: "Commercial Advisor",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.5085,
      lng: 77.4096,
    },
  },

  {
    id: 11,
    slug: "saya-status-noida",
    name: "Saya Status",
    city: "noida",
    type: "Commercial",
    price: "₹35 L onwards",
    priceValue: 3500000,

    location: "Sector 129, Noida",
    images: [
      "/img/noida/n111.jpg",
      "/img/noida/n112.jpg",
      "/img/noida/n113.jpg",
      "/img/noida/n114.jpg",
    ],
    videos: [],
    description: "India’s tallest mall with premium retail spaces.",
    configuration: {
      developer: "Saya Group",
      project: "Saya Status",
      rera: "UPRERAPRJ11141",
      bhk: "Retail",
      size: "100 sq.ft.",
      possession: "Jan 2025",
    },
    amenities: ["Parking", "Lift", "Power Backup"],
    agent: {
      name: "Commercial Advisor",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.5355,
      lng: 77.391,
    },
  },

  {
    id: 12,
    slug: "fusion-rivulet-noida",
    name: "Fusion Rivulet",
    city: "noida",
    type: "Residential",
    price: "₹86 L onwards",
    priceValue: 8600000,

    location: "Sector 12, Greater Noida West",
    images: [
      "/img/noida/n121.jpg",
      "/img/noida/n122.jpg",
      "/img/noida/n123.jpg",
      "/img/noida/n124.jpg",
    ],
    videos: [],
    description: "Eco-friendly premium apartments with open spaces.",
    configuration: {
      developer: "Fusion Limited",
      project: "Fusion Rivulet",
      rera: "UPRERAPRJ145736",
      bhk: "2, 3, 4 BHK",
      size: "579 – 1063 sq.ft.",
      possession: "Apr 2030",
    },
    amenities: ["Swimming Pool", "Landscape Garden", "Gym"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.6066,
      lng: 77.4441,
    },
  },

  {
    id: 13,
    slug: "gaur-yamuna-city-noida",
    name: "Gaur Yamuna City",
    city: "noida",
    type: "Residential",
    price: "₹49 L onwards",
    priceValue: 4900000,

    location: "Yamuna Expressway",
    images: [
      "/img/noida/n131.jpg",
      "/img/noida/n132.jpg",
      "/img/noida/n133.jpg",
      "/img/noida/n134.jpg",
    ],
    videos: [],
    description: "Integrated township with apartments and villas.",
    configuration: {
      developer: "Gaurs Group",
      project: "Gaur Yamuna City",
      rera: "UPRERAPRJ3935",
      bhk: "2, 3, 4 BHK",
      size: "1000 – 1950 sq.ft.",
      possession: "Jan 2028",
    },
    amenities: ["Golf Course", "Swimming Pool", "Club House"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.4744,
      lng: 77.503,
    },
  },

  {
    id: 14,
    slug: "trehan-iris-greno-west",
    name: "Trehan Iris Greno West",
    city: "noida",
    type: "Commercial",
    price: "₹26.5 L onwards",
    priceValue: 2605000,

    location: "Greater Noida West",
    images: [
      "/img/noida/n111.jpg",
      "/img/noida/n112.jpg",
      "/img/noida/n113.jpg",
      "/img/noida/n114.jpg",
    ],
    videos: [],
    description: "Commercial shops and office investment project.",
    configuration: {
      developer: "Trehan Group",
      project: "Iris Greno West",
      rera: "UPRERAPRJ673874",
      bhk: "Retail / Office",
      size: "100 – 1204 sq.ft.",
      possession: "Jun 2026",
    },
    amenities: ["Spa", "Parking", "Security"],
    agent: {
      name: "Commercial Advisor",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.4744,
      lng: 77.503,
    },
  },

  {
    id: 15,
    slug: "godrej-tropical-isle-noida",
    name: "Godrej Tropical Isle",
    city: "noida",
    type: "Residential",
    price: "₹2.49 Cr onwards",
    priceValue: 24900000,

    location: "Sector 146, Noida",
    images: [
      "/img/noida/n151.png",
      "/img/noida/n152.png",
      "/img/noida/n153.png",
      "/img/noida/n154.png",
    ],
    videos: [],
    description: "Tropical-themed luxury apartments by Godrej.",
    configuration: {
      developer: "Godrej Properties",
      project: "Godrej Tropical Isle",
      rera: "UPRERAPRJ303390",
      bhk: "3, 4 BHK",
      size: "1500 – 3250 sq.ft.",
      possession: "Feb 2030",
    },
    amenities: ["Swimming Pool", "Meditation Area", "Gym"],
    agent: {
      name: "Luxury Advisor",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.4744,
      lng: 77.503,
    },
  },

  {
    id: 16,
    slug: "trident-embassy-noida",
    name: "Trident Embassy",
    city: "noida",
    type: "Residential",
    price: "₹79 L onwards",
    priceValue: 7000000,

    location: "Sector 1, Greater Noida West",
    images: [
      "/img/noida/n161.jfif",
      "/img/noida/n162.jfif",
      "/img/noida/n163.jfif",
      "/img/noida/n164.jfif",
    ],
    videos: [],
    description: "Ready-to-move premium residential apartments.",
    configuration: {
      developer: "Trident Realty",
      project: "Trident Embassy",
      rera: "UPRERAPRJ6457",
      bhk: "2, 3, 4 BHK",
      size: "990 – 2294 sq.ft.",
      possession: "Ready",
    },
    amenities: ["Swimming Pool", "Yoga", "Rain Water Harvesting"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.4744,
      lng: 77.503,
    },
  },

  {
    id: 17,
    slug: "nirala-aspire-noida",
    name: "Nirala Aspire",
    city: "noida",
    type: "Residential",
    price: "Price on Request",
    location: "Sector 16, Greater Noida",
    images: [
      "/img/noida/n171.png",
      "/img/noida/n172.png",
      "/img/noida/n173.png",
      "/img/noida/n174.jpg",
    ],
    videos: [],
    description: "Spacious ready apartments in a large township.",
    configuration: {
      developer: "Nirala India Parivar",
      project: "Nirala Aspire",
      rera: "UPRERAPRJ4730",
      bhk: "3 BHK",
      size: "813 – 1282 sq.ft.",
      possession: "Ready",
    },
    amenities: ["Power Backup", "CCTV", "Landscape Garden"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Noida",
    },
    coordinates: {
      lat: 28.4744,
      lng: 77.503,
    },
  },

  /* =========================
   GURGAON PROPERTIES (17)
========================= */

  {
    id: 18,
    slug: "joyville-sector-102-gurgaon",
    name: "Joyville",
    city: "gurgaon",
    type: "Residential",
    price: "₹77 L onwards",
    priceValue: 7700000,

    location: "Sector 102, Gurgaon",
    images: [
      "/img/gurgaon/g11.jpg",
      "/img/gurgaon/g12.jpg",
      "/img/gurgaon/g13.jpg",
      "/img/gurgaon/g14.jpg",
    ],
    videos: [],
    description: "Premium residential apartments by Shapoorji Pallonji.",
    configuration: {
      developer: "Shapoorji Pallonji",
      project: "Joyville",
      rera: "RC/REP/HARERA/GGM/2018/27",
      bhk: "2, 3, 4 BHK",
      size: "N/A – 2600 sq.ft.",
      possession: "Jul 2025",
    },
    amenities: ["Swimming Pool", "Club House", "Gym", "Yoga"],
    agent: {
      name: "PropKeys Consultant",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 19,
    slug: "m3m-antalya-hills-sector-79",
    name: "M3M Antalya Hills",
    city: "gurgaon",
    type: "Residential",
    price: "₹1.3 Cr onwards",
    priceValue: 10300000,

    location: "Sector 79, Gurgaon",
    images: [
      "/img/gurgaon/g21.jpg",
      "/img/gurgaon/g22.jpg",
      "/img/gurgaon/g23.jpg",
      "/img/gurgaon/g24.jpg",
    ],
    videos: [],
    description: "Modern apartments and floors by M3M India.",
    configuration: {
      developer: "M3M",
      project: "M3M Antalya Hills",
      rera: "GGM/650/382/2022/125",
      bhk: "2, 3 BHK",
      size: "1193 – 1534 sq.ft.",
      possession: "Dec 2025",
    },
    amenities: ["Gym", "Rain Water Harvesting", "Badminton Court"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 20,
    slug: "birla-navya-sector-63a",
    name: "Birla Navya",
    city: "gurgaon",
    type: "Residential",
    price: "₹3.15 Cr onwards",
    priceValue: 31500000,

    location: "Sector 63A, Gurgaon",
    images: [
      "/img/gurgaon/g31.jpg",
      "/img/gurgaon/g32.jpg",
      "/img/gurgaon/g33.jpg",
      "/img/gurgaon/g34.jpg",
    ],
    videos: [],
    description: "Luxury floor residences by Birla Estates.",
    configuration: {
      developer: "Birla Estates",
      project: "Birla Navya",
      rera: "GGM/673/405/2023/17",
      bhk: "3, 4 BHK",
      size: "1225 – 2040 sq.ft.",
      possession: "Mar 2026",
    },
    amenities: ["Amphitheatre", "Gym", "Kids Play Area"],
    agent: {
      name: "Luxury Advisor",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 21,
    slug: "smart-world-orchard-sector-61",
    name: "Smart World Orchard",
    city: "gurgaon",
    type: "Residential",
    price: "₹1.65 Cr onwards",
    priceValue: 16500000,

    location: "Sector 61, Gurgaon",
    images: [
      "/img/gurgaon/g41.jpg",
      "/img/gurgaon/g42.jpg",
      "/img/gurgaon/g43.jpg",
      "/img/gurgaon/g44.jpg",
    ],
    videos: [],
    description: "Smart living apartments by Smart World Developers.",
    configuration: {
      developer: "Smart World",
      project: "Smart World Orchard",
      rera: "GGM/506/238/2021/74",
      bhk: "2, 3 BHK",
      size: "1100 – 1800 sq.ft.",
      possession: "Oct 2023",
    },
    amenities: ["Gym", "24x7 Power Backup", "Fire Safety"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 22,
    slug: "adani-brahma-samsara",
    name: "Adani Brahma Samsara",
    city: "gurgaon",
    type: "Residential",
    price: "₹4 Cr onwards",
    priceValue: 40000000,

    location: "Sector 60, Gurgaon",
    images: [
      "/img/gurgaon/g51.jpg",
      "/img/gurgaon/g52.jpg",
      "/img/gurgaon/g53.jpg",
      "/img/gurgaon/g54.jpg",
    ],
    videos: [],
    description: "Ultra luxury floors and villas by Adani Realty.",
    configuration: {
      developer: "Adani Realty",
      project: "Adani Brahma Samsara",
      rera: "HRERA No.197/207/2017",
      bhk: "3, 4 BHK",
      size: "1116 – 2034 sq.ft.",
      possession: "Jun 2020",
    },
    amenities: ["Swimming Pool", "Spa", "Basketball Court", "Security"],
    agent: {
      name: "Luxury Advisor",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 23,
    slug: "tata-la-vida-sector-113",
    name: "Tata La Vida",
    city: "gurgaon",
    type: "Residential",
    price: "₹3 Cr onwards",
    priceValue: 30000000,

    location: "Sector 113, Gurgaon",
    images: [
      "/img/gurgaon/g61.jpg",
      "/img/gurgaon/g62.jpg",
      "/img/gurgaon/g63.jpg",
      "/img/gurgaon/g64.jpg",
    ],
    videos: [],
    description: "Premium residences by Tata Housing.",
    configuration: {
      developer: "Tata Housing",
      project: "Tata La Vida",
      rera: "GGM/639/371/2022/114",
      bhk: "3 BHK",
      size: "1579 sq.ft.",
      possession: "Partially Ready",
    },
    amenities: ["Basketball Court", "Meditation Area", "Garden"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 24,
    slug: "hero-homes-sector-104",
    name: "Hero Homes",
    city: "gurgaon",
    type: "Residential",
    price: "₹1.15 Cr onwards",
    priceValue: 11500000,

    location: "Sector 104, Gurgaon",
    images: [
      "/img/gurgaon/g71.jpg",
      "/img/gurgaon/g72.jpg",
      "/img/gurgaon/g73.jpg",
      "/img/gurgaon/g74.jpg",
      "/img/gurgaon/g75.jpg",
    ],
    videos: [],
    description: "Modern homes by Hero Realty.",
    configuration: {
      developer: "Hero Realty",
      project: "Hero Homes",
      rera: "RC/REP/HARERA/GGM/2018/24",
      bhk: "2, 3 BHK",
      size: "1099 – 1689 sq.ft.",
      possession: "Dec 2024",
    },
    amenities: ["CCTV", "Club House", "Gym"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 25,
    slug: "dlf-garden-city-floors",
    name: "DLF Garden City Floors",
    city: "gurgaon",
    type: "Residential",
    price: "₹1.18 Cr onwards",
    priceValue: 11800000,

    location: "Sector 92, Gurgaon",
    images: [
      "/img/gurgaon/g81.jpeg",
      "/img/gurgaon/g82.jpeg",
      "/img/gurgaon/g83.jpeg",
      "/img/gurgaon/g84.jpeg",
      "/img/gurgaon/g85.jpeg",
    ],
    videos: [],
    description: "Independent luxury floors by DLF.",
    configuration: {
      developer: "DLF",
      project: "DLF Garden City Floors",
      rera: "GGM/443/175/2021/11",
      bhk: "3, 4 BHK",
      size: "1782 – 4739 sq.ft.",
      possession: "Partially Ready",
    },
    amenities: ["Swimming Pool", "Gym", "Power Backup"],
    agent: {
      name: "Luxury Advisor",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  /* =========================
   GURGAON – REMAINING (9)
========================= */

  {
    id: 26,
    slug: "elan-the-presidential-sector-106",
    name: "Elan The Presidential",
    city: "gurgaon",
    type: "Residential",
    price: "₹1.85 Cr onwards",
    priceValue: 18500000,

    location: "Sector 106, Gurgaon",
    images: [
      "/img/gurgaon/g91.jpg",
      "/img/gurgaon/g92.jpg",
      "/img/gurgaon/g93.jpg",
      "/img/gurgaon/g94.jpg",
    ],
    videos: [],
    description: "High-end residences by Elan Group.",
    configuration: {
      developer: "Elan Group",
      project: "Elan The Presidential",
      rera: "GGM/626/358/2022/101",
      bhk: "3, 4, 5 BHK",
      size: "1347 – 4100 sq.ft.",
      possession: "Aug 2024",
    },
    amenities: ["Indoor Games", "Power Backup", "Security"],
    agent: {
      name: "Luxury Advisor",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 27,
    slug: "signature-global-city-79b",
    name: "Signature Global City 79B",
    city: "gurgaon",
    type: "Residential",
    price: "₹88.82 L onwards",
    priceValue: 8882000,

    location: "Sector 79, Gurgaon",
    images: [
      "/img/gurgaon/g101.jpg",
      "/img/gurgaon/g102.jpg",
      "/img/gurgaon/g103.jpg",
      "/img/gurgaon/g104.jpg",
    ],
    videos: [],
    description: "Affordable premium floors by Signature Global.",
    configuration: {
      developer: "Signature Global",
      project: "Signature Global City 79B",
      rera: "GGM/659/391/2023/03",
      bhk: "2, 3 BHK",
      size: "1055 – 2408 sq.ft.",
      possession: "Dec 2023",
    },
    amenities: ["Swimming Pool", "Club House", "Gym"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 28,
    slug: "m3m-route-65",
    name: "M3M Route 65",
    city: "gurgaon",
    type: "Commercial",
    price: "₹60 L onwards",
    priceValue: 6000000,

    location: "Sector 65, Gurgaon",
    images: [
      "/img/gurgaon/g111.jpeg",
      "/img/gurgaon/g112.jpeg",
      "/img/gurgaon/g113.jpeg",
      "/img/gurgaon/g114.jpeg",
    ],
    videos: [],
    description: "High street retail by M3M.",
    configuration: {
      developer: "M3M",
      project: "M3M Route 65",
      rera: "GGM/605/337/2022/80",
      bhk: "Retail Shops",
      size: "250 – 1500 sq.ft.",
      possession: "Feb 2027",
    },
    amenities: ["Restaurant", "Parking", "Power Backup"],
    agent: {
      name: "Commercial Expert",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 29,
    slug: "m3m-paragon-57",
    name: "M3M Paragon 57",
    city: "gurgaon",
    type: "Commercial",
    price: "₹1.2 Cr onwards",
    priceValue: 12000000,

    location: "Sector 57, Gurgaon",
    images: [
      "/img/gurgaon/g121.jpg",
      "/img/gurgaon/g122.jpg",
      "/img/gurgaon/g123.jpg",
      "/img/gurgaon/g123.jpg",
    ],
    videos: [],
    description: "Premium retail destination by M3M.",
    configuration: {
      developer: "M3M",
      project: "M3M Paragon 57",
      rera: "GGM/651/383/2022/126",
      bhk: "Retail Shops",
      size: "300 – 2000 sq.ft.",
      possession: "Aug 2026",
    },
    amenities: ["Visitors Parking", "CCTV", "Power Backup"],
    agent: {
      name: "Commercial Expert",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 30,
    slug: "smart-world-dxp-one",
    name: "Smart World DXP One",
    city: "gurgaon",
    type: "Residential",
    price: "₹2.4 Cr onwards",
    priceValue: 24800000,

    location: "Sector 113, Gurgaon",
    images: [
      "/img/gurgaon/g131.jpg",
      "/img/gurgaon/g132.jpg",
      "/img/gurgaon/g133.jpg",
      "/img/gurgaon/g134.jpg",
    ],
    videos: [],
    description: "Ultra-modern apartments by Smart World.",
    configuration: {
      developer: "Smart World Developers",
      project: "DXP One",
      rera: "GGM/645/377/2022/120",
      bhk: "2, 3, 4 BHK",
      size: "1370 – 2600 sq.ft.",
      possession: "Dec 2027",
    },
    amenities: ["Club House", "Swimming Pool", "Yoga"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 31,
    slug: "m3m-golf-hills-79",
    name: "M3M Golf Hills 79",
    city: "gurgaon",
    type: "Residential",
    price: "₹1.5 Cr onwards",
    priceValue: 15800000,

    location: "Sector 79, Gurgaon",
    images: [
      "/img/gurgaon/g141.jpg",
      "/img/gurgaon/g142.jpg",
      "/img/gurgaon/g143.jpg",
      "/img/gurgaon/g144.jpg",
    ],
    videos: [],
    description: "Golf inspired luxury residences.",
    configuration: {
      developer: "M3M",
      project: "Golf Hills 79",
      rera: "GGM/704/436/2023/48",
      bhk: "2, 3, 4 BHK",
      size: "1420 – 2650 sq.ft.",
      possession: "Feb 2031",
    },
    amenities: ["Golf Course", "Jogging Track", "Community Hall"],
    agent: {
      name: "Luxury Advisor",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 32,
    slug: "dlf-gardencity-sec91",
    name: "DLF Gardencity Sec 91",
    city: "gurgaon",
    type: "Residential",
    price: "₹1.43 Cr onwards",
    priceValue: 14300000,

    location: "Sector 91, Gurgaon",
    images: [
      "/img/gurgaon/g151.jpeg",
      "/img/gurgaon/g152.jpeg",
      "/img/gurgaon/g153.jpeg",
      "/img/gurgaon/g154.jpg",
    ],
    videos: [],
    description: "Ready luxury floors by DLF.",
    configuration: {
      developer: "DLF",
      project: "Gardencity Sec 91",
      rera: "GGM/455/187/2021/23",
      bhk: "3, 4 BHK",
      size: "1789 – 2699 sq.ft.",
      possession: "Ready",
    },
    amenities: ["Power Backup", "Indoor Games", "Parking"],
    agent: {
      name: "Luxury Advisor",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 33,
    slug: "elan-epic-sector-70",
    name: "Elan Epic",
    city: "gurgaon",
    type: "Commercial",
    price: "₹1 Cr onwards",
    priceValue: 10000000,

    location: "Sector 70, Gurgaon",
    images: [
      "/img/gurgaon/g161.jfif",
      "/img/gurgaon/g162.jfif",
      "/img/gurgaon/g163.jfif",
      "/img/gurgaon/g164.jfif",
    ],
    videos: [],
    description: "Iconic retail and entertainment hub.",
    configuration: {
      developer: "Elan Group",
      project: "Elan Epic",
      rera: "RC/REP/HARERA/GGM/2018/30",
      bhk: "Retail",
      size: "250 – 6000 sq.ft.",
      possession: "Dec 2023",
    },
    amenities: ["WiFi", "Parking", "Restaurants"],
    agent: {
      name: "Commercial Expert",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.4595,
      lng: 77.0266,
    },
  },

  {
    id: 34,
    slug: "godrej-nature-plus",
    name: "Godrej Nature Plus",
    city: "gurgaon",
    type: "Residential",
    price: "₹1.15 Cr onwards",
    priceValue: 11500000,

    location: "Sector 33, Sohna Gurgaon",
    images: [
      "/img/gurgaon/g171.jpg",
      "/img/gurgaon/g172.jpg",
      "/img/gurgaon/g173.jpg",
      "/img/gurgaon/g174.jpg",
      "/img/gurgaon/g175.jpg",
    ],
    videos: [],
    description: "Nature-centric homes by Godrej.",
    configuration: {
      developer: "Godrej Properties",
      project: "Godrej Nature Plus",
      rera: "HRERA-2018/1394/265",
      bhk: "2, 3 BHK",
      size: "822 – 1928 sq.ft.",
      possession: "Jun 2024",
    },
    amenities: ["Badminton Court", "Power Backup", "Security"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Gurgaon",
    },
    coordinates: {
      lat: 28.2473,
      lng: 77.0677,
    },
  },

  /* =========================
   CHANDIGARH (5)
========================= */

  {
    id: 35,
    slug: "the-medallion-mohali",
    name: "The Medallion",
    city: "chandigarh",
    type: "Residential",
    price: "₹1.16 Cr onwards",
    priceValue: 11600000,

    location: "Sector 82, Mohali",
    images: [
      "/img/chandigarh/c11.jpg",
      "/img/chandigarh/c12.jpg",
      "/img/chandigarh/c13.jpg",
      "/img/chandigarh/c14.jpg",
    ],
    videos: [],
    description: "Luxury apartments by Turnstone Realty.",
    configuration: {
      developer: "Turnstone Realty",
      project: "The Medallion",
      rera: "PBRERA-SAS81-PR0685",
      bhk: "3, 4 BHK",
      size: "1550 – 2695 sq.ft.",
      possession: "Oct 2025",
    },
    amenities: ["Swimming Pool", "Club House", "Gym"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Chandigarh",
    },
    coordinates: {
      lat: 30.7046,
      lng: 76.7179,
    },
  },

  {
    id: 36,
    slug: "joynest-moh-1",
    name: "Joynest MOH 1",
    city: "chandigarh",
    type: "Residential",
    price: "₹38.9 L onwards",
    priceValue: 3890000,

    location: "Zirakpur",
    images: [
      "/img/chandigarh/c21.jpg",
      "/img/chandigarh/c22.jpg",
      "/img/chandigarh/c23.jpg",
      "/img/chandigarh/c24.jpg",
      "/img/chandigarh/c25.jpg",
    ],
    videos: [],
    description: "Affordable homes in Zirakpur.",
    configuration: {
      developer: "Sushma Buildtech",
      project: "Joynest MOH 1",
      rera: "PBRERA-SAS79-PR0083",
      bhk: "1, 2, 3 BHK",
      size: "625 – 1640 sq.ft.",
      possession: "Ready",
    },
    amenities: ["Gym", "Swimming Pool", "Tennis Court"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Chandigarh",
    },
    coordinates: {
      lat: 30.7046,
      lng: 76.7179,
    },
  },

  {
    id: 37,
    slug: "sushma-belleza",
    name: "Sushma Belleza",
    city: "chandigarh",
    type: "Residential",
    price: "₹87.07 L onwards",
    priceValue: 8707000,

    location: "Zirakpur, Chandigarh",
    images: [
      "/img/chandigarh/c31.jpg",
      "/img/chandigarh/c32.jpg",
      "/img/chandigarh/c33.jpg",
      "/img/chandigarh/c34.jpg",
    ],
    videos: [],
    description: "Elegant apartments by Sushma Group.",
    configuration: {
      developer: "Sushma Buildtech",
      project: "Sushma Belleza",
      rera: "PBRERA-SAS79-PR0680",
      bhk: "3, 4 BHK",
      size: "1317 – 3400 sq.ft.",
      possession: "Dec 2027",
    },
    amenities: ["Landscape Garden", "Club House", "Lift"],
    agent: {
      name: "Residential Expert",
      image: "/img/agents/t4.jpg",
      location: "Chandigarh",
    },
    coordinates: {
      lat: 30.7046,
      lng: 76.7179,
    },
  },

  {
    id: 38,
    slug: "ananta-aspire",
    name: "The Ananta Aspire",
    city: "chandigarh",
    type: "Residential",
    price: "₹1.19 Cr onwards",
    priceValue: 11900000,

    location: "Zirakpur",
    images: [
      "/img/chandigarh/c41.jpg",
      "/img/chandigarh/c42.jpg",
      "/img/chandigarh/c43.jpg",
      "/img/chandigarh/c44.jpg",
      "/img/chandigarh/c45.jpg",
    ],
    videos: [],
    description: "Premium residences by Svastiga Infra.",
    configuration: {
      developer: "Svastiga Infra",
      project: "The Ananta Aspire",
      rera: "PBRERA-SAS79-PR0777",
      bhk: "3, 4, 5 BHK",
      size: "1060 – 2554 sq.ft.",
      possession: "Dec 2025",
    },
    amenities: ["Club House", "Parking", "Rain Water Harvesting"],
    agent: {
      name: "Luxury Advisor",
      image: "/img/agents/t4.jpg",
      location: "Chandigarh",
    },
    coordinates: {
      lat: 30.7046,
      lng: 76.7179,
    },
  },

  {
    id: 39,
    slug: "sushma-capital",
    name: "Sushma Capital",
    city: "chandigarh",
    type: "Commercial",
    price: "₹65 L onwards",
    priceValue: 6500000,

    location: "Airport Road, Mohali",
    images: [
      "/img/chandigarh/c52.jfif",
      "/img/chandigarh/c53.jfif",
      "/img/chandigarh/c54.jfif",
      "/img/chandigarh/c51.jpg",
    ],
    videos: [],
    description: "Commercial hub with offices and shops.",
    configuration: {
      developer: "Sushma Buildtech",
      project: "Sushma Capital",
      rera: "PBRERA-SAS79-PC0091",
      bhk: "Office / Shop",
      size: "650 sq.ft.",
      possession: "Feb 2024",
    },
    amenities: ["Power Backup", "Parking", "Fire Safety"],
    agent: {
      name: "Commercial Expert",
      image: "/img/agents/t4.jpg",
      location: "Chandigarh",
    },
    coordinates: {
      lat: 30.7046,
      lng: 76.7179,
    },
  },
  {
    id: 40,
    slug: "nirala-gateway-greater-noida-west",
    name: "Nirala Gateway",
    city: "noida",
    type: "commercial",
    price: "₹16 L onwards",
    location: "Sector 12, Greater Noida West",
    images: [
      "/img/noida/n231.jpg",
      "/img/noida/n232.jpg",
      "/img/noida/n233.jpg",
      "/img/noida/n234.jpg",
    ],
    videos: [],
    description:
      "A premium mixed-use commercial development offering studio apartments, retail spaces and F&B zones with excellent expressway connectivity.",
    configuration: {
      developer: "Nirala World",
      project: "Nirala Gateway",
      rera: "UPRERAPRJ531916",
      bhk: "Studio Apartments / Retail",
      size: "On Request",
      possession: "Under Construction",
    },
    amenities: [
      "Retail Spaces",
      "F&B Zones",
      "Bank Loan Available",
      "Flexible Payment Plan",
      "High Speed Lifts",
      "Major Expressway Connectivity",
    ],
    agent: {
      name: "PropKeys Commercial Expert",
      image: "/img/agents/t4.jpg",
      location: "Greater Noida West",
    },
    coordinates: {
      lat: 28.6066,
      lng: 77.4441,
    },
  },
  {
    id: 41,
    slug: "nirala-diadem-greater-noida-west",
    name: "Nirala Diadem",
    city: "noida",
    type: "commercial",
    price: "₹16 L onwards",
    location: "Sector 10, Greater Noida West",
    images: [
      "/img/noida/n231.jpg",
      "/img/noida/n232.jpg",
      "/img/noida/n233.jpg",
      "/img/noida/n234.jpg",
    ],
    videos: [],
    description:
      "An elite commercial landmark featuring studio apartments, multiplex, retail spaces and smart living zones by Nirala World.",
    configuration: {
      developer: "Nirala World",
      project: "Nirala Diadem",
      rera: "UPRERAPRJ254971",
      bhk: "Studio Apartments / Retail",
      size: "On Request",
      possession: "Under Construction",
    },
    amenities: [
      "Studio Apartments",
      "Multiplex Cinema",
      "Retail Spaces",
      "Flexible Payment Plan",
      "Bank Loan Available",
      "Excellent Road Connectivity",
    ],
    agent: {
      name: "PropKeys Commercial Expert",
      image: "/img/agents/t4.jpg",
      location: "Greater Noida West",
    },
    coordinates: {
      lat: 28.6066,
      lng: 77.4441,
    },
  },
  {
    id: 42,
    slug: "modern-a-shape-villas-almora",
    name: "Modern A-Shape Villas",
    city: "almora",
    type: "villas",
    price: "₹1.5 Cr",
    location: "Almora, Uttarakhand",

    images: [
      "/img/almora/a11.jfif",
      "/img/almora/a12.jfif",
      "/img/almora/a13.jfif",
      "/img/almora/a14.jfif",
    ], // you will add later
    videos: [],

    description:
      "Government approved modern A-shape villas located amidst the Himalayan landscape of Almora.",

    configuration: {
      developer: "AGF Group",
      project: "AGF Farms – A Shape Villas",
      rera: "Government Approved",
      bhk: "2 BHK",
      size: "On Request",
      possession: "On Going",
    },

    amenities: [
      "Mountain View",
      "Private Deck",
      "Bank Loan Approved",
      "Gated Community",
    ],

    agent: {
      name: "AGF Farms Consultant",
      image: "/img/agents/t4.jpg",
      location: "Uttarakhand",
    },
  },

  {
    id: 43,
    slug: "agf-almora-uttarakhand",
    name: "AGF Almora",
    city: "almora",
    type: "villas",
    price: "₹65 L onwards",
    location: "Almora, Uttarakhand",
    images: [
      "/img/almora/a12.jfif",
      "/img/almora/a11.jfif",
      "/img/almora/a13.jfif",
      "/img/almora/a14.jfif",
    ],
    videos: [],
    description:
      "Luxury mountain living by AGF Group offering modern A-shape villas and premium dome homes in the scenic hills of Almora, Uttarakhand. Ideal for second homes and investment.",
    configuration: {
      developer: "AGF Group",
      project: "AGF Almora",
      rera: "Government Approved",
      bhk: "2 BHK",
      size: "On Request",
      possession: "Ready to Move / Under Development",
    },
    amenities: [
      "Mountain View",
      "Luxury Villas",
      "Assured Rental Option",
      "Bank Loan Approved",
      "Freehold Property",
      "Gated Community",
    ],
    agent: {
      name: "AGF Property Consultant",
      image: "/img/agents/t4.jpg",
      location: "Uttarakhand",
    },
    coordinates: {
      lat: 29.5892,
      lng: 79.6461,
    },
  },
  {
    id: 44,
    slug: "nirala-trio-greater-noida-west",
    name: "Nirala Trio",
    city: "greater noida west",
    type: "residential",
    price: "₹1.44 Cr onwards",
    location: "Sector 02, Techzone 04, Greater Noida West",

    images: [
      "/img/noida/n221.jpg",
      "/img/noida/n222.jpg",
      "/img/noida/n223.jpg",
      "/img/noida/n224.jpg",
    ],

    videos: [],

    description:
      "Ultra-luxurious 3 BHK apartments with modular kitchen, AC in all rooms, glass balcony railings, and premium specifications in Greater Noida West.",

    configuration: {
      developer: "Nirala World",
      project: "Nirala Trio",
      rera: "UPRERAPRJ8549",
      bhk: "3 BHK",
      size: "1325 – 1675 sq.ft.",
      possession: "Possession Soon",
    },

    amenities: [
      "Modular Kitchen",
      "AC in All Rooms",
      "Wardrobe in All Rooms",
      "Club Membership Free",
      "1 Car Parking Free",
      "1 KVA Power Backup",
      "EEC & FFC Free",
    ],

    agent: {
      name: "Aatulyam Realty Consultant",
      image: "/img/agents/t4.jpg",
      location: "Greater Noida West",
    },
    coordinates: {
      lat: 28.6066,
      lng: 77.4441,
    },
  },

  {
    id: 45,
    slug: "godrej-arden-greater-noida",
    name: "Godrej Arden",
    city: "greater noida",
    type: "residential",
    price: "₹2.30 Cr onwards",
    location: "Sigma III, Greater Noida",

    images: [
      "/img/noida/n211.jfif",
      "/img/noida/n212.jfif",
      "/img/noida/n213.jfif",
      "/img/noida/n214.jfif",
    ],

    videos: ["https://www.youtube.com/watch?v=T51WyOwWSWU"],

    description:
      "Godrej Arden is a premium low-density residential development in Sigma III, Greater Noida, offering verdant living with expansive green belts, excellent connectivity, and luxury residences.",

    configuration: {
      developer: "Godrej Properties",
      project: "Godrej Arden",
      rera: "Awaited",
      bhk: "2, 3 & 4 BHK",
      size: "1375 – 2700 sq.ft.",
      possession: "New Launch",
    },

    amenities: [
      "10 Acre Green Belt",
      "Low Density Living",
      "Luxury Clubhouse",
      "Excellent Connectivity",
      "Open & Airy Views",
      "Power Backup",
      "Landscaped Gardens",
    ],

    agent: {
      name: "Aatulyam Realty Consultant",
      image: "/img/agents/t4.jpg",
      location: "Greater Noida",
    },
    coordinates: {
      lat: 28.4744,
      lng: 77.503,
    },
  },
  {
    id: 46,
    slug: "eternia-residences-greater-noida-west",
    name: "Eternia Residences",
    city: "greater noida west",
    type: "residential",
    price: "₹1.72 Cr onwards",
    location: "Near Ek Murti Chowk, Greater Noida West",

    images: [
      "/img/noida/n201.jfif",
      "/img/noida/n202.jfif",
      "/img/noida/n203.jfif",
      "/img/noida/n204.jfif",
    ],

    videos: [],

    description:
      "Eternia Residences is a premium gated residential project developed by NBCC under the supervision of the Supreme Court. Offering 2, 3, and 4 BHK luxury apartments with select units suitable for commercial use, Eternia stands out as a high-potential investment destination in Greater Noida West.",

    configuration: {
      developer: "NBCC (India) Ltd",
      project: "Eternia Residences",
      rera: "Applied",
      bhk: "3 & 4 BHK",
      size: "1932 – 2625 sq.ft.",
      possession: "Pre-Launch",
    },

    amenities: [
      "Luxury Clubhouse",
      "Swimming Pool",
      "Modern Gym",
      "Indoor Games",
      "Jogging Track",
      "Kids Play Area",
      "Senior Citizen Garden",
      "Landscaped Podium Gardens",
      "High-Speed Elevators",
      "24x7 Security",
      "Power Backup",
    ],

    agent: {
      name: "Aatulyam Realty Consultant",
      image: "/img/agents/t4.jpg",
      location: "Greater Noida West",
    },
    coordinates: {
      lat: 28.6066,
      lng: 77.4441,
    },
  },
  {
    id: 47,
    slug: "golden-grande-greater-noida-west",
    name: "Golden Grande",
    city: "noida",
    type: "Commercial",
    price: "₹32,000 / sq.ft onwards",
    priceValue: 32000,

    location: "TechZone 4, Greater Noida West",

    images: [
      "/img/noida/n191.jpg",
      "/img/noida/n192.jpg",
      "/img/noida/n193.jpg",
      "/img/noida/n194.jpg",
    ],

    videos: [],

    description:
      "Golden Grande is a premium mixed-use commercial development by Ashrai Infra, offering high-street retail, office spaces, F&B zones, and iconic towers in Greater Noida West. Designed as a landmark business and lifestyle destination.",

    configuration: {
      developer: "Ashrai Infra",
      project: "Golden Grande",
      rera: "UPRERAPRJ301910",
      bhk: "Retail / Office Space",
      size: "On Request",
      possession: "Under Construction",
    },

    amenities: [
      "High Street Retail",
      "Office Spaces",
      "Food & Beverage Zone",
      "Reflection Pool",
      "Water Fountains",
      "Alfresco Dining",
      "Rooftop Restaurants",
      "High-Speed Elevators",
      "100% Power Backup",
      "Ample Parking",
      "24x7 Security",
    ],

    agent: {
      name: "Aatulyam Realty Consultant",
      image: "/img/agents/t4.jpg",
      location: "Greater Noida West",
    },
    coordinates: {
      lat: 28.6066,
      lng: 77.4441,
    },
  },
  {
    id: 48,
    slug: "agf-horizons-dholera",
    name: "AGF Horizons Dholera",
    city: "dholera",
    type: "residential",
    price: "₹7,500 / sq. yd",
    priceValue: 7500,

    location: "Kotda, Dholera, Gujarat",

    images: [
      "/img/dholera/d21.jfif",
      "/img/dholera/d12.jpg",
      "/img/dholera/d13.jpg",
      "/img/dholera/d14.jpg",
    ],

    videos: [],

    description:
      "AGF Horizons is a plotted development in Dholera Smart City offering residential, commercial, and industrial plots. Strategically located near DMIC with smart infrastructure, this project is ideal for early investors seeking high ROI.",

    configuration: {
      developer: "AGF Group",
      project: "Horizons Dholera",
      rera: "Government Approved",
      bhk: "Plots",
      size: "On Request",
      possession: "Registry on Full Payment",
    },

    amenities: [
      "Dholera Smart City Location",
      "Near DMIC Corridor",
      "Wide Roads & Corner Plots",
      "Park Facing Options",
      "Underground Utilities",
      "Solar Ready Infrastructure",
      "Upcoming International Airport",
      "High ROI Investment Zone",
    ],

    agent: {
      name: "AGF Property Consultant",
      image: "/img/agents/t4.jpg",
      location: "Dholera, Gujarat",
    },
    coordinates: {
      lat: 22.2486,
      lng: 72.1953,
    },
  },
  {
    id: 49,
    slug: "agf-aurya-city-dholera",
    name: "AGF Aurya City",
    city: "dholera",
    type: "plots",
    price: "₹7,500 / sq. yd",
    priceValue: 7500,

    location: "Kotda, Dholera Smart City, Gujarat",

    images: [
      "/img/dholera/d11.jpg",
      "/img/dholera/d12.jpg",
      "/img/dholera/d13.jpg",
      "/img/dholera/d14.jpg",
    ],

    videos: [],

    description:
      "AGF Aurya City is a premium plotted township spread across approx. 250 acres in Dholera Smart City. The project offers residential plots with wide roads, green belts, parks, water bodies, and future-ready smart infrastructure—ideal for long-term investment and high ROI.",

    configuration: {
      developer: "AGF Group",
      project: "Aurya City Dholera",
      rera: "Government Approved",
      bhk: "Residential Plots",
      size: "50 – 1100 sq. yd",
      possession: "Registry on Full Payment",
    },

    amenities: [
      "250 Acre Integrated Township",
      "Residential & Commercial Plots",
      "40 ft & 25 ft Wide Roads",
      "Landscaped Parks & Green Belts",
      "Water Body & Lake View",
      "Club House & Community Spaces",
      "School & Hospital Zone",
      "Temple Area",
      "Gated Entry with Security",
      "Future Smart City Infrastructure",
      "High ROI Investment Zone",
    ],

    agent: {
      name: "AGF Property Consultant",
      image: "/img/agents/t4.jpg",
      location: "Dholera, Gujarat",
    },
    coordinates: {
      lat: 22.2486,
      lng: 72.1953,
    },
  },
  {
    id: 50,
    slug: "amoda-sari-luxury-domes-almora",
    name: "Amoda Sari – Luxury Domes",
    city: "almora",
    type: "luxury dome",
    price: "₹65 Lakh onwards",
    priceValue: 6500000,

    location: "Amoda Sari, Petsal, Almora, Uttarakhand",

    images: [
      "/img/almora/a21.jfif",
      "/img/almora/a22.jfif",
      "/img/almora/a23.jfif",
      "/img/almora/a24.jfif",
    ],

    videos: [],

    description:
      "Amoda Sari offers fully furnished luxury domes set amidst deep forests of Almora. Designed for eco-luxury living with assured rental returns, this project is ideal for investors seeking passive income and long-term appreciation.",

    configuration: {
      developer: "AGF Farms / Globstay Leisure Pvt Ltd",
      project: "Amoda Sari",
      rera: "Approved by District Administration",
      bhk: "Studio Dome",
      size: "150 sq yd plot | 540 sq ft carpet",
      possession: "As per construction schedule",
    },

    amenities: [
      "Fully Furnished Luxury Domes",
      "Private Lawn",
      "Forest & Mountain Views",
      "Gated Community",
      "On-site Security",
      "Professional Property Management",
      "Eco-Friendly Architecture",
    ],

    agent: {
      name: "AGF Farms Consultant",
      image: "/img/agents/t4.jpg",
      location: "Almora, Uttarakhand",
    },
    coordinates: {
      lat: 29.5892,
      lng: 79.6461,
    },
  },
  {
    id: 51,
    slug: "amoda-sari-a-shape-villas-almora",
    name: "Amoda Sari – A-Shape Villas",
    city: "almora",
    type: "villas",
    price: "₹1.5 Cr onwards",
    priceValue: 15000000,

    location: "Amoda Sari, Petsal, Almora, Uttarakhand",

    images: [
      "/img/almora/a11.jfif",
      "/img/almora/a12.jfif",
      "/img/almora/a13.jfif",
      "/img/almora/a14.jfif",
    ],

    videos: [],

    description:
      "Modern A-Shape villas at Amoda Sari offer luxury mountain living with a revenue-sharing rental model. Fully managed by Globstay, these villas are perfect for second-home buyers and investors looking for hassle-free rental income.",

    configuration: {
      developer: "AGF Farms / Globstay Leisure Pvt Ltd",
      project: "Amoda Sari",
      rera: "Approved by District Administration",
      bhk: "2, 3, 4 BHK",
      size: "300 sq yd plot | 1500–2200 sq ft",
      possession: "As per construction plan",
    },

    amenities: [
      "Private Pool (select units)",
      "Fully Furnished Villas",
      "Mountain & River Views",
      "Professional Rental Management",
      "Eco-Friendly Design",
      "High Rental Demand Zone",
    ],

    agent: {
      name: "AGF Farms Consultant",
      image: "/img/agents/t4.jpg",
      location: "Almora, Uttarakhand",
    },
    coordinates: {
      lat: 29.5892,
      lng: 79.6461,
    },
  },
  {
    id: 52,
    slug: "nirala-estate-phase-5-greater-noida-west",
    name: "Nirala Estate – Phase V",
    city: "greater noida west",
    type: "residential",
    price: "₹1.53 Cr onwards",
    priceValue: 15375000,

    location: "GH-04, Techzone IV, Greater Noida West",

    images: [
      "/img/noida/n181.jpg",
      "/img/noida/n182.jpg",
      "/img/noida/n183.jpg",
      "/img/noida/n184.jpg",
    ],

    videos: [],

    description:
      "Nirala Estate Phase V offers premium 3 BHK apartments in Techzone IV, Greater Noida West. Designed for modern urban living, the project features spacious layouts, landscaped greens, and a wide range of lifestyle amenities with excellent connectivity to Noida and Delhi.",

    configuration: {
      developer: "Nirala Infratech Pvt. Ltd.",
      project: "Nirala Estate – Phase V",
      rera: "UPRERAPRJ (Phase-wise Approved)",
      bhk: "3 BHK",
      size: "1250 – 1897 sq.ft.",
      possession: "Under Construction / Possession Soon",
    },

    amenities: [
      "Swimming Pool",
      "Club House",
      "Amphitheatre",
      "Children Play Area",
      "Central Green Park",
      "Badminton Court",
      "Open Gym",
      "Yoga & Meditation Garden",
      "High-Speed Elevators",
      "24x7 Gated Security",
      "Power Backup",
    ],

    agent: {
      name: "Aatulyam Realty Consultant",
      image: "/img/agents/t4.jpg",
      location: "Greater Noida West",
    },
    coordinates: {
      lat: 28.6066,
      lng: 77.4441,
    },
  },
];
