export interface Destination {
  id: string;
  name: string;
  nearestStationId: string;
  recommendedExit: string | null;
  walkMinutes: number;
  walkingSteps: string[];
  category: string;
  aliases: string[];
}

export const destinations: Destination[] = [
  // === MAJOR ATTRACTIONS ===
  {
    id: "canada-place",
    name: "Canada Place",
    nearestStationId: "waterfront",
    recommendedExit: "West Exit",
    walkMinutes: 3,
    walkingSteps: [
      "Exit via the West Exit towards Canada Place",
      "Walk straight ahead — you'll see the white sails of Canada Place",
      "Cross the plaza and enter through the main doors",
    ],
    category: "Attraction",
    aliases: ["cruise terminal", "convention centre west"],
  },
  {
    id: "science-world",
    name: "Science World",
    nearestStationId: "main-street-science-world",
    recommendedExit: "Main Exit",
    walkMinutes: 2,
    walkingSteps: [
      "Exit the station — Science World's geodesic dome is directly visible",
      "Walk towards the dome along the pathway",
      "Enter through the main entrance facing False Creek",
    ],
    category: "Attraction",
    aliases: ["telus world of science", "science centre"],
  },
  {
    id: "vancouver-art-gallery",
    name: "Vancouver Art Gallery",
    nearestStationId: "vancouver-city-centre",
    recommendedExit: "Georgia Street Exit",
    walkMinutes: 4,
    walkingSteps: [
      "Exit via the Georgia Street exit",
      "Walk east on Georgia Street for 2 blocks",
      "The Art Gallery is on your right at Hornby Street — look for the lion statues at the entrance",
      "Main entrance is on the Robson Square side (south)",
    ],
    category: "Attraction",
    aliases: ["art gallery", "vag", "robson square"],
  },
  {
    id: "gastown-steam-clock",
    name: "Gastown Steam Clock",
    nearestStationId: "waterfront",
    recommendedExit: "East Exit",
    walkMinutes: 5,
    walkingSteps: [
      "Exit via the East Exit (Howe Street)",
      "Walk east along Cordova Street for 3 blocks",
      "Turn left onto Water Street — you're now in Gastown",
      "Walk 1 block — the Steam Clock is on your left at the corner of Cambie Street",
    ],
    category: "Attraction",
    aliases: ["gastown", "steam clock", "water street"],
  },
  {
    id: "bc-place",
    name: "BC Place Stadium",
    nearestStationId: "stadium-chinatown",
    recommendedExit: "Stadium Exit",
    walkMinutes: 3,
    walkingSteps: [
      "Exit via the Stadium Exit",
      "Walk towards the large dome — BC Place is directly ahead",
      "Follow signs to your gate entrance along Terry Fox Plaza",
    ],
    category: "Sports & Entertainment",
    aliases: ["bc place", "whitecaps", "bc lions", "stadium"],
  },
  {
    id: "rogers-arena",
    name: "Rogers Arena",
    nearestStationId: "stadium-chinatown",
    recommendedExit: "Stadium Exit",
    walkMinutes: 4,
    walkingSteps: [
      "Exit via the Stadium Exit towards Terry Fox Plaza",
      "Walk past BC Place on your right",
      "Rogers Arena is the next building — follow Pat Quinn Way",
      "Main entrance is on the south side",
    ],
    category: "Sports & Entertainment",
    aliases: ["canucks", "hockey arena", "concerts rogers arena"],
  },
  // === SHOPPING ===
  {
    id: "pacific-centre",
    name: "Pacific Centre Mall",
    nearestStationId: "vancouver-city-centre",
    recommendedExit: "Granville Street Exit",
    walkMinutes: 1,
    walkingSteps: [
      "Exit via the Granville Street exit",
      "The mall entrance is immediately at street level — you'll see Nordstrom",
      "Enter through the glass doors",
    ],
    category: "Shopping",
    aliases: ["pacific centre", "nordstrom", "holt renfrew"],
  },
  {
    id: "metrotown-mall",
    name: "Metropolis at Metrotown",
    nearestStationId: "metrotown",
    recommendedExit: "Metrotown Mall Exit",
    walkMinutes: 2,
    walkingSteps: [
      "Exit via the Metrotown Mall exit",
      "Follow the covered walkway directly into the mall",
      "You'll enter near the food court level",
    ],
    category: "Shopping",
    aliases: ["metrotown", "metropolis", "metrotown mall"],
  },
  {
    id: "brentwood-mall",
    name: "The Amazing Brentwood",
    nearestStationId: "brentwood-town-centre",
    recommendedExit: "Mall Exit",
    walkMinutes: 2,
    walkingSteps: [
      "Exit via the Mall Exit",
      "Follow the covered walkway — it connects directly to The Amazing Brentwood",
      "Enter on Level 1 near the food hall",
    ],
    category: "Shopping",
    aliases: ["brentwood", "brentwood mall", "amazing brentwood"],
  },
  {
    id: "richmond-centre",
    name: "Richmond Centre Mall",
    nearestStationId: "richmond-brighouse",
    recommendedExit: "Main Exit",
    walkMinutes: 3,
    walkingSteps: [
      "Exit the station to No. 3 Road",
      "Walk north along No. 3 Road for 1 block",
      "Richmond Centre entrance is on your left",
    ],
    category: "Shopping",
    aliases: ["richmond centre", "richmond mall"],
  },
  {
    id: "aberdeen-centre",
    name: "Aberdeen Centre",
    nearestStationId: "aberdeen",
    recommendedExit: "Main Exit",
    walkMinutes: 3,
    walkingSteps: [
      "Exit the station",
      "Walk south on Hazelbridge Way",
      "Aberdeen Centre entrance is on your right — look for the large glass facade",
    ],
    category: "Shopping",
    aliases: ["aberdeen mall", "aberdeen centre mall"],
  },
  {
    id: "mcarthurglen",
    name: "McArthurGlen Designer Outlet",
    nearestStationId: "templeton",
    recommendedExit: "Main Exit",
    walkMinutes: 5,
    walkingSteps: [
      "Exit Templeton Station",
      "Walk south along Templeton Street",
      "Follow signs to McArthurGlen — the outlet mall is visible from the station",
      "Enter through the main entrance on the east side",
    ],
    category: "Shopping",
    aliases: ["mcarthurglen", "designer outlet", "outlet mall", "airport outlet"],
  },
  {
    id: "lougheed-mall",
    name: "Lougheed Town Centre Mall",
    nearestStationId: "lougheed-town-centre",
    recommendedExit: "Mall Exit",
    walkMinutes: 2,
    walkingSteps: [
      "Exit via the Mall Exit",
      "Walk directly across the plaza into the mall entrance",
    ],
    category: "Shopping",
    aliases: ["lougheed mall", "lougheed town centre mall"],
  },
  {
    id: "coquitlam-centre",
    name: "Coquitlam Centre Mall",
    nearestStationId: "lafarge-lake-douglas",
    recommendedExit: "Main Exit",
    walkMinutes: 5,
    walkingSteps: [
      "Exit the station towards Pinetree Way",
      "Walk north along Pinetree Way for about 3 minutes",
      "Coquitlam Centre entrance is on your right",
    ],
    category: "Shopping",
    aliases: ["coquitlam centre", "coquitlam mall"],
  },
  // === TRANSIT & TRAVEL ===
  {
    id: "yvr",
    name: "Vancouver International Airport (YVR)",
    nearestStationId: "yvr-airport",
    recommendedExit: "Departures Exit",
    walkMinutes: 3,
    walkingSteps: [
      "Exit the station",
      "Follow signs to Departures (upstairs) or Arrivals (downstairs)",
      "For departures: take the escalator up to the check-in level",
      "For arrivals: follow signs to the arrivals hall on the lower level",
    ],
    category: "Transit",
    aliases: ["yvr", "airport", "vancouver airport", "fly", "flight"],
  },
  // === EDUCATION ===
  {
    id: "sfu-burnaby",
    name: "SFU Burnaby Campus",
    nearestStationId: "production-way-university",
    recommendedExit: "SFU Exit",
    walkMinutes: 2,
    walkingSteps: [
      "Exit via the SFU Exit",
      "Walk to the bus bay area",
      "Take the 145 or 144 bus up Burnaby Mountain (about 12 min ride)",
      "The bus drops you at SFU Transit Exchange",
    ],
    category: "Education",
    aliases: ["sfu", "simon fraser", "burnaby mountain"],
  },
  {
    id: "sfu-harbour-centre",
    name: "SFU Harbour Centre (Downtown)",
    nearestStationId: "waterfront",
    recommendedExit: "East Exit",
    walkMinutes: 4,
    walkingSteps: [
      "Exit via the East Exit (Howe Street)",
      "Walk east along Hastings Street for 2 blocks",
      "SFU Harbour Centre is on the left — look for the tall tower with the SFU logo",
      "Main entrance is at 515 W Hastings Street",
    ],
    category: "Education",
    aliases: ["sfu downtown", "harbour centre", "sfu harbour"],
  },
  {
    id: "langara-college",
    name: "Langara College",
    nearestStationId: "langara-49th-avenue",
    recommendedExit: "Main Exit",
    walkMinutes: 5,
    walkingSteps: [
      "Exit the station to 49th Avenue",
      "Walk east on 49th Avenue for about 3 blocks",
      "Langara College main entrance is on your right at 100 W 49th Avenue",
    ],
    category: "Education",
    aliases: ["langara", "langara college"],
  },
  // === NEIGHBORHOODS & DINING ===
  {
    id: "chinatown",
    name: "Chinatown",
    nearestStationId: "stadium-chinatown",
    recommendedExit: "Chinatown Exit",
    walkMinutes: 3,
    walkingSteps: [
      "Exit via the Chinatown Exit",
      "Walk through the Millennium Gate (the ornate archway)",
      "You're on Pender Street — the heart of Chinatown",
      "Dr. Sun Yat-Sen Garden is to your right on Carrall Street",
    ],
    category: "Neighborhood",
    aliases: ["chinatown", "pender street", "keefer"],
  },
  {
    id: "commercial-drive",
    name: "Commercial Drive (The Drive)",
    nearestStationId: "commercial-broadway",
    recommendedExit: "North Exit",
    walkMinutes: 2,
    walkingSteps: [
      "Exit via the North Exit",
      "Walk north on Commercial Drive",
      "You'll immediately find cafes, restaurants, and shops along both sides",
    ],
    category: "Neighborhood",
    aliases: ["the drive", "commercial drive", "little italy"],
  },
  {
    id: "yaletown",
    name: "Yaletown",
    nearestStationId: "yaletown-roundhouse",
    recommendedExit: "Mainland Street Exit",
    walkMinutes: 2,
    walkingSteps: [
      "Exit via the Mainland Street Exit",
      "Walk along Mainland Street — you'll see converted warehouse restaurants and boutiques",
      "Hamilton and Homer Streets run parallel with more dining options",
    ],
    category: "Neighborhood",
    aliases: ["yaletown", "yaletown restaurants"],
  },
  {
    id: "olympic-village-area",
    name: "Olympic Village Waterfront",
    nearestStationId: "olympic-village",
    recommendedExit: "Main Exit",
    walkMinutes: 4,
    walkingSteps: [
      "Exit the station",
      "Walk north towards False Creek",
      "Follow the seawall path — you'll pass Craft Beer Market and Tap & Barrel",
      "The waterfront plaza with public art is straight ahead",
    ],
    category: "Neighborhood",
    aliases: ["olympic village", "false creek", "craft beer market"],
  },
  // === PARKS ===
  {
    id: "queen-elizabeth-park",
    name: "Queen Elizabeth Park",
    nearestStationId: "oakridge-41st-avenue",
    recommendedExit: "Main Exit",
    walkMinutes: 10,
    walkingSteps: [
      "Exit the station to 41st Avenue",
      "Walk east on 41st Avenue for about 5 blocks",
      "Turn left on Cambie Street and walk north 2 blocks",
      "Park entrance is on your right — walk uphill for the Bloedel Conservatory and viewpoint",
    ],
    category: "Park",
    aliases: ["qe park", "queen elizabeth", "bloedel conservatory"],
  },
  {
    id: "central-park-burnaby",
    name: "Central Park (Burnaby)",
    nearestStationId: "patterson",
    recommendedExit: "Main Exit",
    walkMinutes: 5,
    walkingSteps: [
      "Exit Patterson Station",
      "Walk north on Patterson Avenue",
      "The park entrance is 2 blocks north — look for the trails entering the forest",
    ],
    category: "Park",
    aliases: ["central park", "burnaby central park"],
  },
  // === HOSPITALS ===
  {
    id: "vgh",
    name: "Vancouver General Hospital",
    nearestStationId: "broadway-city-hall",
    recommendedExit: "Broadway Exit",
    walkMinutes: 8,
    walkingSteps: [
      "Exit via the Broadway Exit",
      "Walk west on Broadway for about 5 blocks",
      "Turn right on Laurel Street",
      "VGH main entrance is on your right at 899 W 12th Avenue",
    ],
    category: "Hospital",
    aliases: ["vgh", "vancouver general", "hospital"],
  },
  {
    id: "royal-columbian",
    name: "Royal Columbian Hospital",
    nearestStationId: "new-westminster",
    recommendedExit: "Main Exit",
    walkMinutes: 10,
    walkingSteps: [
      "Exit New Westminster Station",
      "Walk east on Columbia Street",
      "Turn left (north) on Brunette Avenue",
      "Follow signs to Royal Columbian Hospital",
      "Main entrance is at 330 E Columbia Street",
    ],
    category: "Hospital",
    aliases: ["royal columbian", "rch"],
  },
  // === ENTERTAINMENT ===
  {
    id: "granville-entertainment",
    name: "Granville Entertainment District",
    nearestStationId: "granville",
    recommendedExit: "Granville Street Exit",
    walkMinutes: 2,
    walkingSteps: [
      "Exit via the Granville Street exit",
      "Walk south on Granville Street",
      "Bars, clubs, and theaters line both sides of the street between Robson and Davie",
    ],
    category: "Entertainment",
    aliases: ["granville strip", "nightlife", "clubs", "bars downtown"],
  },
  {
    id: "river-market",
    name: "River Market (New Westminster)",
    nearestStationId: "new-westminster",
    recommendedExit: "Main Exit",
    walkMinutes: 5,
    walkingSteps: [
      "Exit New Westminster Station",
      "Walk south towards the waterfront",
      "Follow signs to the Quay — River Market is the building along the boardwalk",
      "Enter through the main doors on the river side",
    ],
    category: "Shopping",
    aliases: ["river market", "new west quay", "quay"],
  },
  {
    id: "surrey-city-hall",
    name: "Surrey City Hall",
    nearestStationId: "surrey-central",
    recommendedExit: "Main Exit",
    walkMinutes: 4,
    walkingSteps: [
      "Exit Surrey Central Station",
      "Walk south along City Parkway",
      "Surrey City Hall is the large modern building on your left",
      "Main entrance faces City Parkway",
    ],
    category: "Government",
    aliases: ["surrey city hall", "surrey civic centre"],
  },
];

export function getWalkingDirections(destinationId: string): Destination | undefined {
  return destinations.find((d) => d.id === destinationId);
}

export function findDestination(query: string): Destination | undefined {
  const normalized = query.toLowerCase().trim();

  const exactMatch = destinations.find(
    (d) => d.name.toLowerCase() === normalized || d.id === normalized
  );
  if (exactMatch) return exactMatch;

  const aliasMatch = destinations.find((d) =>
    d.aliases.some((a) => a === normalized)
  );
  if (aliasMatch) return aliasMatch;

  const partialMatch = destinations.find(
    (d) =>
      d.name.toLowerCase().includes(normalized) ||
      normalized.includes(d.name.toLowerCase()) ||
      d.aliases.some(
        (a) => a.includes(normalized) || normalized.includes(a)
      )
  );
  if (partialMatch) return partialMatch;

  return undefined;
}

export function searchDestinations(query: string): Destination[] {
  const normalized = query.toLowerCase().trim();
  return destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(normalized) ||
      d.aliases.some((a) => a.includes(normalized)) ||
      d.category.toLowerCase().includes(normalized)
  );
}

export function getAllDestinations(): Destination[] {
  return destinations;
}
