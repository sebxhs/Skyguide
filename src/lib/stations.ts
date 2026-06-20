export interface StationExit {
  name: string;
  landmarks: string[];
  description: string;
}

export interface Station {
  id: string;
  name: string;
  lines: Line[];
  exits: StationExit[];
  zone: number;
  lat: number;
  lng: number;
  boardingTip: string;
  neighborhoodContext: string;
}

export type Line = "expo" | "millennium" | "canada";

export interface Connection {
  from: string;
  to: string;
  line: Line;
  travelMinutes: number;
}

export const LINE_COLORS: Record<Line, string> = {
  expo: "#1A5BA3",
  millennium: "#FDB813",
  canada: "#00A4E4",
};

export const LINE_NAMES: Record<Line, string> = {
  expo: "Expo Line",
  millennium: "Millennium Line",
  canada: "Canada Line",
};

export const LINE_TERMINALS: Record<Line, { east: string; west: string }> = {
  expo: { east: "King George", west: "Waterfront" },
  millennium: { east: "Lafarge Lake-Douglas", west: "VCC-Clark" },
  canada: { east: "Waterfront", west: "Richmond-Brighouse / YVR-Airport" },
};

export const stations: Station[] = [
  // === EXPO LINE (Waterfront → King George) ===
  {
    id: "waterfront",
    name: "Waterfront",
    lines: ["expo", "canada"],
    zone: 1,
    lat: 49.2856,
    lng: -123.1115,
    exits: [
      { name: "West Exit", landmarks: ["Canada Place", "Pan Pacific Hotel", "Convention Centre"], description: "Towards the waterfront and cruise ship terminal" },
      { name: "East Exit (Howe St)", landmarks: ["Howe Street", "Cordova Street", "Gastown"], description: "Towards Gastown and downtown core" },
      { name: "SeaBus Exit", landmarks: ["SeaBus Terminal", "Lonsdale Quay Ferry"], description: "Transfer to SeaBus to North Vancouver" },
    ],
    boardingTip: "This is the western terminus for the Expo Line. Trains depart from platform level.",
    neighborhoodContext: "Downtown Vancouver waterfront, near Canada Place and the Convention Centre",
  },
  {
    id: "burrard",
    name: "Burrard",
    lines: ["expo"],
    zone: 1,
    lat: 49.2856,
    lng: -123.1207,
    exits: [
      { name: "Burrard Street Exit", landmarks: ["Burrard Street", "Royal Centre Mall", "Hyatt Regency"], description: "Main exit to Burrard Street" },
      { name: "Dunsmuir Street Exit", landmarks: ["Dunsmuir Street", "Cathedral Place"], description: "Exit to Dunsmuir and financial district" },
    ],
    boardingTip: "Stand in the middle of the platform for fastest exit access.",
    neighborhoodContext: "Heart of downtown Vancouver financial district",
  },
  {
    id: "granville",
    name: "Granville",
    lines: ["expo"],
    zone: 1,
    lat: 49.2832,
    lng: -123.1161,
    exits: [
      { name: "Granville Street Exit", landmarks: ["Granville Street", "Pacific Centre Mall", "Hudson's Bay"], description: "Main shopping district exit" },
      { name: "Dunsmuir Street Exit", landmarks: ["Dunsmuir Street", "SFU Harbour Centre"], description: "Exit towards SFU campus" },
    ],
    boardingTip: "Stand near the front of the train for the Granville Street exit.",
    neighborhoodContext: "Downtown shopping and entertainment district on Granville Street",
  },
  {
    id: "stadium-chinatown",
    name: "Stadium-Chinatown",
    lines: ["expo", "millennium"],
    zone: 1,
    lat: 49.2794,
    lng: -123.1098,
    exits: [
      { name: "Stadium Exit", landmarks: ["BC Place Stadium", "Rogers Arena", "Terry Fox Plaza"], description: "Exit towards sports venues" },
      { name: "Chinatown Exit", landmarks: ["Chinatown Gate", "Dr. Sun Yat-Sen Garden", "Keefer Street"], description: "Exit towards Chinatown" },
    ],
    boardingTip: "Transfer point between Expo and Millennium Lines. Follow signs carefully.",
    neighborhoodContext: "Between BC Place Stadium and historic Chinatown",
  },
  {
    id: "main-street-science-world",
    name: "Main Street-Science World",
    lines: ["expo"],
    zone: 1,
    lat: 49.2733,
    lng: -123.1006,
    exits: [
      { name: "Main Exit", landmarks: ["Science World", "Main Street", "VIA Rail Station"], description: "Main exit towards Science World dome" },
    ],
    boardingTip: "Stand at the back of the train (heading east) for quickest exit.",
    neighborhoodContext: "Near Science World and the False Creek seawall",
  },
  {
    id: "commercial-broadway",
    name: "Commercial-Broadway",
    lines: ["expo", "millennium"],
    zone: 1,
    lat: 49.2627,
    lng: -123.0688,
    exits: [
      { name: "Broadway Exit", landmarks: ["Broadway", "Commercial Drive", "Safeway"], description: "Exit to Broadway and Commercial Drive" },
      { name: "North Exit", landmarks: ["Venables Street", "Commercial Drive restaurants"], description: "Exit towards north Commercial Drive" },
    ],
    boardingTip: "Major transfer station. Expo Line is on the lower level, Millennium Line is on the upper level.",
    neighborhoodContext: "The Drive — eclectic neighborhood with cafes, restaurants, and shops",
  },
  {
    id: "nanaimo",
    name: "Nanaimo",
    lines: ["expo"],
    zone: 1,
    lat: 49.2484,
    lng: -123.0559,
    exits: [
      { name: "Main Exit", landmarks: ["Nanaimo Street", "29th Avenue", "Safeway"], description: "Exit to Nanaimo Street" },
    ],
    boardingTip: "Small station. Exit from either end of the platform.",
    neighborhoodContext: "Residential East Vancouver neighborhood",
  },
  {
    id: "29th-avenue",
    name: "29th Avenue",
    lines: ["expo"],
    zone: 1,
    lat: 49.2443,
    lng: -123.0461,
    exits: [
      { name: "Main Exit", landmarks: ["29th Avenue", "Nanaimo Street"], description: "Exit to 29th Avenue" },
    ],
    boardingTip: "Small station with one main exit.",
    neighborhoodContext: "Quiet residential area in East Vancouver",
  },
  {
    id: "joyce-collingwood",
    name: "Joyce-Collingwood",
    lines: ["expo"],
    zone: 1,
    lat: 49.2385,
    lng: -123.0318,
    exits: [
      { name: "Main Exit", landmarks: ["Joyce Street", "Collingwood Village", "Real Canadian Superstore"], description: "Exit to Joyce Street" },
    ],
    boardingTip: "Stand in the middle of the train for the main exit.",
    neighborhoodContext: "Collingwood neighborhood with diverse dining options",
  },
  {
    id: "patterson",
    name: "Patterson",
    lines: ["expo"],
    zone: 1,
    lat: 49.2298,
    lng: -123.0126,
    exits: [
      { name: "Main Exit", landmarks: ["Patterson Avenue", "Central Park (south end)"], description: "Exit to Patterson Avenue" },
    ],
    boardingTip: "Small station. Stand anywhere on the platform.",
    neighborhoodContext: "Near the south end of Central Park, Burnaby border",
  },
  {
    id: "metrotown",
    name: "Metrotown",
    lines: ["expo"],
    zone: 1,
    lat: 49.2259,
    lng: -123.0039,
    exits: [
      { name: "Metrotown Mall Exit", landmarks: ["Metropolis at Metrotown", "Crystal Mall", "Central Boulevard"], description: "Exit directly to the mall" },
      { name: "South Exit", landmarks: ["Kingsway", "Central Boulevard", "Bonsor Recreation Centre"], description: "Exit towards Kingsway" },
    ],
    boardingTip: "Stand at the front of the train (heading east) for the mall exit.",
    neighborhoodContext: "Burnaby's largest shopping district with Metropolis at Metrotown",
  },
  {
    id: "royal-oak",
    name: "Royal Oak",
    lines: ["expo"],
    zone: 2,
    lat: 49.2201,
    lng: -122.9886,
    exits: [
      { name: "Main Exit", landmarks: ["Royal Oak Avenue", "Rumble Street"], description: "Exit to Royal Oak Avenue" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Residential Burnaby near Royal Oak Avenue",
  },
  {
    id: "edmonds",
    name: "Edmonds",
    lines: ["expo"],
    zone: 2,
    lat: 49.2122,
    lng: -122.9592,
    exits: [
      { name: "Main Exit", landmarks: ["Edmonds Street", "Highgate Village", "Byrne Creek Ravine Park"], description: "Exit to Edmonds Street" },
    ],
    boardingTip: "Stand near the back of the train (heading east).",
    neighborhoodContext: "Edmonds neighborhood in south Burnaby",
  },
  {
    id: "22nd-street",
    name: "22nd Street",
    lines: ["expo"],
    zone: 2,
    lat: 49.2001,
    lng: -122.9490,
    exits: [
      { name: "Main Exit", landmarks: ["22nd Street", "7th Avenue"], description: "Exit to 22nd Street" },
    ],
    boardingTip: "Stand at the back of the train (heading east).",
    neighborhoodContext: "Quiet area near the New Westminster border",
  },
  {
    id: "new-westminster",
    name: "New Westminster",
    lines: ["expo"],
    zone: 2,
    lat: 49.2015,
    lng: -122.9126,
    exits: [
      { name: "Main Exit", landmarks: ["Columbia Street", "New Westminster Quay", "River Market"], description: "Exit to Columbia Street and the quay" },
    ],
    boardingTip: "Stand at the front of the train (heading east) for the main exit.",
    neighborhoodContext: "Historic downtown New Westminster near the Fraser River",
  },
  {
    id: "columbia",
    name: "Columbia",
    lines: ["expo"],
    zone: 2,
    lat: 49.2049,
    lng: -122.9061,
    exits: [
      { name: "Main Exit", landmarks: ["Columbia Street", "City Hall"], description: "Exit to Columbia Street" },
    ],
    boardingTip: "Branch point: trains split here to King George or Production Way.",
    neighborhoodContext: "Downtown New Westminster, near City Hall",
  },
  {
    id: "scott-road",
    name: "Scott Road",
    lines: ["expo"],
    zone: 3,
    lat: 49.2044,
    lng: -122.8741,
    exits: [
      { name: "Main Exit", landmarks: ["Scott Road (120th Street)", "Bus Loop"], description: "Exit to Scott Road" },
    ],
    boardingTip: "Stand at the back of the train (heading east).",
    neighborhoodContext: "Surrey border near Scott Road",
  },
  {
    id: "gateway",
    name: "Gateway",
    lines: ["expo"],
    zone: 3,
    lat: 49.1990,
    lng: -122.8509,
    exits: [
      { name: "Main Exit", landmarks: ["108th Avenue", "Gateway Station bus loop"], description: "Exit to bus loop" },
    ],
    boardingTip: "Stand near the middle of the train.",
    neighborhoodContext: "Surrey, near 108th Avenue",
  },
  {
    id: "surrey-central",
    name: "Surrey Central",
    lines: ["expo"],
    zone: 3,
    lat: 49.1897,
    lng: -122.8479,
    exits: [
      { name: "Main Exit", landmarks: ["City Parkway", "Surrey City Hall", "Central City Shopping Centre"], description: "Exit to Surrey city centre" },
    ],
    boardingTip: "Stand at the front of the train (heading east).",
    neighborhoodContext: "Surrey city centre, near City Hall and Central City Mall",
  },
  {
    id: "king-george",
    name: "King George",
    lines: ["expo"],
    zone: 3,
    lat: 49.1828,
    lng: -122.8448,
    exits: [
      { name: "Main Exit", landmarks: ["King George Boulevard", "Bus Loop", "Whalley"], description: "Exit to King George Boulevard" },
    ],
    boardingTip: "End of the line. All passengers exit here.",
    neighborhoodContext: "Eastern terminus in Surrey, near King George Boulevard",
  },
  // === MILLENNIUM LINE (VCC-Clark → Lafarge Lake-Douglas) ===
  {
    id: "vcc-clark",
    name: "VCC-Clark",
    lines: ["millennium"],
    zone: 1,
    lat: 49.2659,
    lng: -123.0789,
    exits: [
      { name: "Main Exit", landmarks: ["Clark Drive", "VCC Campus", "Great Northern Way"], description: "Exit to Clark Drive" },
    ],
    boardingTip: "Western terminus of Millennium Line. All trains depart east from here.",
    neighborhoodContext: "Near Vancouver Community College and the False Creek Flats",
  },
  {
    id: "renfrew",
    name: "Renfrew",
    lines: ["millennium"],
    zone: 1,
    lat: 49.2589,
    lng: -123.0453,
    exits: [
      { name: "Main Exit", landmarks: ["Renfrew Street", "Renfrew Community Centre"], description: "Exit to Renfrew Street" },
    ],
    boardingTip: "Small station. Stand near the middle of the train.",
    neighborhoodContext: "Residential East Vancouver near Renfrew Street",
  },
  {
    id: "rupert",
    name: "Rupert",
    lines: ["millennium"],
    zone: 1,
    lat: 49.2611,
    lng: -123.0327,
    exits: [
      { name: "Main Exit", landmarks: ["Rupert Street", "Renfrew Ravine Park"], description: "Exit to Rupert Street" },
    ],
    boardingTip: "Stand in the middle or back of the train.",
    neighborhoodContext: "Residential area near Renfrew Ravine Park",
  },
  {
    id: "gilmore",
    name: "Gilmore",
    lines: ["millennium"],
    zone: 1,
    lat: 49.2650,
    lng: -123.0134,
    exits: [
      { name: "Main Exit", landmarks: ["Gilmore Avenue", "Brentwood Town Centre (nearby)"], description: "Exit to Gilmore Avenue" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Near Brentwood area in Burnaby",
  },
  {
    id: "brentwood-town-centre",
    name: "Brentwood Town Centre",
    lines: ["millennium"],
    zone: 1,
    lat: 49.2664,
    lng: -123.0016,
    exits: [
      { name: "Mall Exit", landmarks: ["The Amazing Brentwood Mall", "Lougheed Highway"], description: "Exit directly to The Amazing Brentwood" },
      { name: "South Exit", landmarks: ["Halifax Street", "Beta Avenue"], description: "Exit to residential area south" },
    ],
    boardingTip: "Stand at the front of the train (heading east) for the mall exit.",
    neighborhoodContext: "The Amazing Brentwood shopping complex in Burnaby",
  },
  {
    id: "holdom",
    name: "Holdom",
    lines: ["millennium"],
    zone: 2,
    lat: 49.2646,
    lng: -122.9822,
    exits: [
      { name: "Main Exit", landmarks: ["Holdom Avenue", "Winston Street"], description: "Exit to Holdom Avenue" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Residential Burnaby near Holdom Avenue",
  },
  {
    id: "sperling-burnaby-lake",
    name: "Sperling-Burnaby Lake",
    lines: ["millennium"],
    zone: 2,
    lat: 49.2591,
    lng: -122.9641,
    exits: [
      { name: "Main Exit", landmarks: ["Sperling Avenue", "Burnaby Lake Regional Park"], description: "Exit to Sperling Avenue" },
    ],
    boardingTip: "Stand near the back of the train (heading east).",
    neighborhoodContext: "Near Burnaby Lake Regional Park",
  },
  {
    id: "lake-city-way",
    name: "Lake City Way",
    lines: ["millennium"],
    zone: 2,
    lat: 49.2545,
    lng: -122.9391,
    exits: [
      { name: "Main Exit", landmarks: ["Lake City Way", "North Road"], description: "Exit to Lake City Way" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Burnaby, near Lake City Way commercial area",
  },
  {
    id: "production-way-university",
    name: "Production Way-University",
    lines: ["millennium"],
    zone: 2,
    lat: 49.2534,
    lng: -122.9181,
    exits: [
      { name: "SFU Exit", landmarks: ["SFU Burnaby Campus (bus transfer)", "Production Way"], description: "Exit and transfer to bus for SFU" },
      { name: "South Exit", landmarks: ["University Crescent"], description: "Exit south" },
    ],
    boardingTip: "Stand at the front for the SFU bus transfer exit.",
    neighborhoodContext: "Gateway to SFU Burnaby Mountain via bus transfer",
  },
  {
    id: "lougheed-town-centre",
    name: "Lougheed Town Centre",
    lines: ["millennium"],
    zone: 2,
    lat: 49.2486,
    lng: -122.8970,
    exits: [
      { name: "Mall Exit", landmarks: ["Lougheed Town Centre Mall", "Austin Avenue"], description: "Exit to the mall" },
      { name: "North Exit", landmarks: ["Cameron Street", "Lougheed Highway"], description: "Exit to Lougheed Highway" },
    ],
    boardingTip: "Stand at the front of the train (heading east) for the mall exit.",
    neighborhoodContext: "Lougheed Town Centre shopping area in Burnaby/Coquitlam border",
  },
  {
    id: "burquitlam",
    name: "Burquitlam",
    lines: ["millennium"],
    zone: 2,
    lat: 49.2613,
    lng: -122.8898,
    exits: [
      { name: "Main Exit", landmarks: ["Clarke Road", "North Road", "Como Lake Avenue"], description: "Exit to Clarke Road" },
    ],
    boardingTip: "Stand near the middle of the train.",
    neighborhoodContext: "Burnaby/Coquitlam border area",
  },
  {
    id: "moody-centre",
    name: "Moody Centre",
    lines: ["millennium"],
    zone: 3,
    lat: 49.2778,
    lng: -122.8458,
    exits: [
      { name: "Main Exit", landmarks: ["Murray Street", "Moody Park", "St. Johns Street"], description: "Exit to Murray Street" },
    ],
    boardingTip: "Stand at the back of the train (heading east).",
    neighborhoodContext: "Port Moody near Moody Park",
  },
  {
    id: "inlet-centre",
    name: "Inlet Centre",
    lines: ["millennium"],
    zone: 3,
    lat: 49.2773,
    lng: -122.8282,
    exits: [
      { name: "Main Exit", landmarks: ["Ioco Road", "Port Moody City Hall", "Burrard Inlet"], description: "Exit towards the inlet" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Port Moody near Burrard Inlet",
  },
  {
    id: "coquitlam-central",
    name: "Coquitlam Central",
    lines: ["millennium"],
    zone: 3,
    lat: 49.2739,
    lng: -122.7999,
    exits: [
      { name: "Main Exit", landmarks: ["Barnet Highway", "Coquitlam Bus Loop", "Henderson Place Mall"], description: "Exit to bus loop and Barnet Highway" },
    ],
    boardingTip: "Major bus transfer point. Stand near the front of the train.",
    neighborhoodContext: "Coquitlam transit hub",
  },
  {
    id: "lincoln",
    name: "Lincoln",
    lines: ["millennium"],
    zone: 3,
    lat: 49.2802,
    lng: -122.7942,
    exits: [
      { name: "Main Exit", landmarks: ["Lincoln Avenue", "Como Lake Avenue"], description: "Exit to Lincoln Avenue" },
    ],
    boardingTip: "Small station. Stand anywhere on the platform.",
    neighborhoodContext: "Residential Coquitlam near Lincoln Avenue",
  },
  {
    id: "lafarge-lake-douglas",
    name: "Lafarge Lake-Douglas",
    lines: ["millennium"],
    zone: 3,
    lat: 49.2856,
    lng: -122.7917,
    exits: [
      { name: "Main Exit", landmarks: ["Pinetree Way", "Coquitlam Centre Mall", "Lafarge Lake"], description: "Exit towards Coquitlam Centre" },
    ],
    boardingTip: "End of the line. All passengers exit. Mall is a short walk north.",
    neighborhoodContext: "Eastern terminus near Coquitlam Centre and Lafarge Lake",
  },
  // === CANADA LINE (Waterfront → Richmond-Brighouse / YVR-Airport) ===
  {
    id: "vancouver-city-centre",
    name: "Vancouver City Centre",
    lines: ["canada"],
    zone: 1,
    lat: 49.2830,
    lng: -123.1187,
    exits: [
      { name: "Granville Street Exit", landmarks: ["Granville Street", "Nordstrom", "Pacific Centre"], description: "Exit to Granville Street shopping" },
      { name: "Georgia Street Exit", landmarks: ["Georgia Street", "Vancouver Art Gallery", "Robson Square"], description: "Exit towards the Art Gallery" },
    ],
    boardingTip: "Stand near the front for Granville Street exit, back for Georgia Street exit.",
    neighborhoodContext: "Downtown Vancouver core, major shopping and cultural hub",
  },
  {
    id: "yaletown-roundhouse",
    name: "Yaletown-Roundhouse",
    lines: ["canada"],
    zone: 1,
    lat: 49.2743,
    lng: -123.1217,
    exits: [
      { name: "Davie Street Exit", landmarks: ["Davie Street", "Yaletown warehouses", "Roundhouse Community Centre"], description: "Exit to Yaletown" },
      { name: "Mainland Street Exit", landmarks: ["Mainland Street", "Homer Street restaurants"], description: "Exit to Mainland Street dining area" },
    ],
    boardingTip: "Stand at the back of the train (heading south) for Davie Street.",
    neighborhoodContext: "Trendy Yaletown neighborhood with boutiques and restaurants",
  },
  {
    id: "olympic-village",
    name: "Olympic Village",
    lines: ["canada"],
    zone: 1,
    lat: 49.2664,
    lng: -123.1177,
    exits: [
      { name: "Main Exit", landmarks: ["2nd Avenue", "Athletes Village", "Craft Beer Market", "False Creek seawall"], description: "Exit to Olympic Village" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Former Olympic athletes village, trendy area near False Creek",
  },
  {
    id: "broadway-city-hall",
    name: "Broadway-City Hall",
    lines: ["canada"],
    zone: 1,
    lat: 49.2633,
    lng: -123.1148,
    exits: [
      { name: "Broadway Exit", landmarks: ["Broadway", "Cambie Street", "Vancouver City Hall"], description: "Exit to Broadway and Cambie" },
      { name: "City Hall Exit", landmarks: ["City Hall", "Cambie Heritage Boulevard"], description: "Exit towards Vancouver City Hall" },
    ],
    boardingTip: "Stand at the front of the train (heading south) for the City Hall exit.",
    neighborhoodContext: "Near Vancouver City Hall on the Cambie corridor",
  },
  {
    id: "king-edward",
    name: "King Edward",
    lines: ["canada"],
    zone: 1,
    lat: 49.2490,
    lng: -123.1160,
    exits: [
      { name: "Main Exit", landmarks: ["King Edward Avenue", "Cambie Street"], description: "Exit to King Edward Avenue" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Residential area on Cambie corridor",
  },
  {
    id: "oakridge-41st-avenue",
    name: "Oakridge-41st Avenue",
    lines: ["canada"],
    zone: 1,
    lat: 49.2332,
    lng: -123.1168,
    exits: [
      { name: "Main Exit", landmarks: ["41st Avenue", "Oakridge Centre (under redevelopment)", "Cambie Street"], description: "Exit to 41st Avenue" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Near Oakridge Centre on 41st Avenue",
  },
  {
    id: "langara-49th-avenue",
    name: "Langara-49th Avenue",
    lines: ["canada"],
    zone: 1,
    lat: 49.2263,
    lng: -123.1161,
    exits: [
      { name: "Main Exit", landmarks: ["49th Avenue", "Langara College", "Langara Golf Course"], description: "Exit to 49th Avenue" },
    ],
    boardingTip: "Stand at the front of the train (heading south).",
    neighborhoodContext: "Near Langara College and Langara Golf Course",
  },
  {
    id: "marine-drive",
    name: "Marine Drive",
    lines: ["canada"],
    zone: 2,
    lat: 49.2095,
    lng: -123.1169,
    exits: [
      { name: "Main Exit", landmarks: ["Marine Drive", "Cambie Street", "Marpole community"], description: "Exit to Marine Drive" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Marpole neighborhood near Marine Drive",
  },
  {
    id: "bridgeport",
    name: "Bridgeport",
    lines: ["canada"],
    zone: 2,
    lat: 49.1956,
    lng: -123.1261,
    exits: [
      { name: "Main Exit", landmarks: ["River Road", "McArthurGlen Designer Outlet", "Bridgeport Road"], description: "Exit to Bridgeport Road" },
    ],
    boardingTip: "Branch point: trains split here to YVR Airport or Richmond-Brighouse.",
    neighborhoodContext: "Richmond, near McArthurGlen Designer Outlet mall",
  },
  {
    id: "templeton",
    name: "Templeton",
    lines: ["canada"],
    zone: 2,
    lat: 49.1968,
    lng: -123.1418,
    exits: [
      { name: "Main Exit", landmarks: ["Templeton Street", "Airport area hotels"], description: "Exit for airport area" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Near YVR airport and airport hotels",
  },
  {
    id: "sea-island-centre",
    name: "Sea Island Centre",
    lines: ["canada"],
    zone: 2,
    lat: 49.1986,
    lng: -123.1585,
    exits: [
      { name: "Main Exit", landmarks: ["Russ Baker Way", "Airport hotels", "Float plane terminal"], description: "Exit for Sea Island businesses" },
    ],
    boardingTip: "Stand at the front of the train.",
    neighborhoodContext: "Sea Island near YVR, hotels and businesses",
  },
  {
    id: "yvr-airport",
    name: "YVR-Airport",
    lines: ["canada"],
    zone: 2,
    lat: 49.1947,
    lng: -123.1815,
    exits: [
      { name: "Arrivals Exit", landmarks: ["YVR Arrivals Hall", "Ground Transportation", "Taxi stand"], description: "Exit to airport arrivals level" },
      { name: "Departures Exit", landmarks: ["Check-in counters", "Departures level"], description: "Exit to airport departures level" },
    ],
    boardingTip: "End of the airport branch. Follow signs to your terminal.",
    neighborhoodContext: "Vancouver International Airport (YVR)",
  },
  {
    id: "aberdeen",
    name: "Aberdeen",
    lines: ["canada"],
    zone: 2,
    lat: 49.1840,
    lng: -123.1362,
    exits: [
      { name: "Main Exit", landmarks: ["Aberdeen Centre Mall", "Hazelbridge Way", "Cambie Road"], description: "Exit to Aberdeen Centre" },
    ],
    boardingTip: "Stand at the back of the train (heading south).",
    neighborhoodContext: "Richmond, near Aberdeen Centre mall",
  },
  {
    id: "lansdowne",
    name: "Lansdowne",
    lines: ["canada"],
    zone: 2,
    lat: 49.1744,
    lng: -123.1362,
    exits: [
      { name: "Main Exit", landmarks: ["Lansdowne Road", "Lansdowne Centre", "No. 3 Road"], description: "Exit to Lansdowne area" },
    ],
    boardingTip: "Stand in the middle of the train.",
    neighborhoodContext: "Richmond, near Lansdowne Centre",
  },
  {
    id: "richmond-brighouse",
    name: "Richmond-Brighouse",
    lines: ["canada"],
    zone: 2,
    lat: 49.1682,
    lng: -123.1365,
    exits: [
      { name: "Main Exit", landmarks: ["No. 3 Road", "Richmond Centre Mall", "Minoru Boulevard"], description: "Exit to Richmond city centre" },
    ],
    boardingTip: "End of the Richmond branch. All passengers exit.",
    neighborhoodContext: "Richmond city centre near Richmond Centre mall",
  },
];

export const connections: Connection[] = [
  // Expo Line
  { from: "waterfront", to: "burrard", line: "expo", travelMinutes: 2 },
  { from: "burrard", to: "granville", line: "expo", travelMinutes: 1 },
  { from: "granville", to: "stadium-chinatown", line: "expo", travelMinutes: 2 },
  { from: "stadium-chinatown", to: "main-street-science-world", line: "expo", travelMinutes: 2 },
  { from: "main-street-science-world", to: "commercial-broadway", line: "expo", travelMinutes: 3 },
  { from: "commercial-broadway", to: "nanaimo", line: "expo", travelMinutes: 2 },
  { from: "nanaimo", to: "29th-avenue", line: "expo", travelMinutes: 1 },
  { from: "29th-avenue", to: "joyce-collingwood", line: "expo", travelMinutes: 2 },
  { from: "joyce-collingwood", to: "patterson", line: "expo", travelMinutes: 2 },
  { from: "patterson", to: "metrotown", line: "expo", travelMinutes: 2 },
  { from: "metrotown", to: "royal-oak", line: "expo", travelMinutes: 2 },
  { from: "royal-oak", to: "edmonds", line: "expo", travelMinutes: 3 },
  { from: "edmonds", to: "22nd-street", line: "expo", travelMinutes: 2 },
  { from: "22nd-street", to: "new-westminster", line: "expo", travelMinutes: 3 },
  { from: "new-westminster", to: "columbia", line: "expo", travelMinutes: 2 },
  { from: "columbia", to: "scott-road", line: "expo", travelMinutes: 3 },
  { from: "scott-road", to: "gateway", line: "expo", travelMinutes: 2 },
  { from: "gateway", to: "surrey-central", line: "expo", travelMinutes: 2 },
  { from: "surrey-central", to: "king-george", line: "expo", travelMinutes: 2 },
  // Millennium Line
  { from: "vcc-clark", to: "commercial-broadway", line: "millennium", travelMinutes: 2 },
  { from: "commercial-broadway", to: "renfrew", line: "millennium", travelMinutes: 3 },
  { from: "renfrew", to: "rupert", line: "millennium", travelMinutes: 2 },
  { from: "rupert", to: "gilmore", line: "millennium", travelMinutes: 2 },
  { from: "gilmore", to: "brentwood-town-centre", line: "millennium", travelMinutes: 2 },
  { from: "brentwood-town-centre", to: "holdom", line: "millennium", travelMinutes: 2 },
  { from: "holdom", to: "sperling-burnaby-lake", line: "millennium", travelMinutes: 2 },
  { from: "sperling-burnaby-lake", to: "lake-city-way", line: "millennium", travelMinutes: 3 },
  { from: "lake-city-way", to: "production-way-university", line: "millennium", travelMinutes: 2 },
  { from: "production-way-university", to: "lougheed-town-centre", line: "millennium", travelMinutes: 2 },
  { from: "lougheed-town-centre", to: "burquitlam", line: "millennium", travelMinutes: 3 },
  { from: "burquitlam", to: "moody-centre", line: "millennium", travelMinutes: 3 },
  { from: "moody-centre", to: "inlet-centre", line: "millennium", travelMinutes: 2 },
  { from: "inlet-centre", to: "coquitlam-central", line: "millennium", travelMinutes: 3 },
  { from: "coquitlam-central", to: "lincoln", line: "millennium", travelMinutes: 2 },
  { from: "lincoln", to: "lafarge-lake-douglas", line: "millennium", travelMinutes: 2 },
  // Canada Line
  { from: "waterfront", to: "vancouver-city-centre", line: "canada", travelMinutes: 2 },
  { from: "vancouver-city-centre", to: "yaletown-roundhouse", line: "canada", travelMinutes: 2 },
  { from: "yaletown-roundhouse", to: "olympic-village", line: "canada", travelMinutes: 1 },
  { from: "olympic-village", to: "broadway-city-hall", line: "canada", travelMinutes: 2 },
  { from: "broadway-city-hall", to: "king-edward", line: "canada", travelMinutes: 2 },
  { from: "king-edward", to: "oakridge-41st-avenue", line: "canada", travelMinutes: 2 },
  { from: "oakridge-41st-avenue", to: "langara-49th-avenue", line: "canada", travelMinutes: 2 },
  { from: "langara-49th-avenue", to: "marine-drive", line: "canada", travelMinutes: 3 },
  { from: "marine-drive", to: "bridgeport", line: "canada", travelMinutes: 3 },
  { from: "bridgeport", to: "templeton", line: "canada", travelMinutes: 2 },
  { from: "templeton", to: "sea-island-centre", line: "canada", travelMinutes: 2 },
  { from: "sea-island-centre", to: "yvr-airport", line: "canada", travelMinutes: 3 },
  { from: "bridgeport", to: "aberdeen", line: "canada", travelMinutes: 2 },
  { from: "aberdeen", to: "lansdowne", line: "canada", travelMinutes: 2 },
  { from: "lansdowne", to: "richmond-brighouse", line: "canada", travelMinutes: 2 },
  // Cross-line transfers (walking time at transfer stations)
  { from: "stadium-chinatown", to: "stadium-chinatown", line: "expo", travelMinutes: 3 },
  { from: "commercial-broadway", to: "commercial-broadway", line: "expo", travelMinutes: 4 },
  { from: "waterfront", to: "waterfront", line: "expo", travelMinutes: 5 },
];

export function getStation(id: string): Station | undefined {
  return stations.find((s) => s.id === id);
}

export function findStationByName(query: string): Station | undefined {
  const normalized = query.toLowerCase().trim();
  return stations.find(
    (s) =>
      s.name.toLowerCase() === normalized ||
      s.id === normalized ||
      s.name.toLowerCase().includes(normalized) ||
      normalized.includes(s.name.toLowerCase())
  );
}

export function getStationsByLine(line: Line): Station[] {
  return stations.filter((s) => s.lines.includes(line));
}
