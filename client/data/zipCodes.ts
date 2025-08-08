// ZIP code to city/state mapping - Sample comprehensive data
// In production, this would be a much larger dataset or API call

interface ZipCodeData {
  zipCode: string;
  city: string;
  state: string;
  county: string;
  latitude: number;
  longitude: number;
}

// Sample ZIP code database - represents major ZIP codes across all states
export const ZIP_CODE_DATABASE: Record<string, ZipCodeData> = {
  // California
  "90210": {
    zipCode: "90210",
    city: "Beverly Hills",
    state: "CA",
    county: "Los Angeles",
    latitude: 34.0901,
    longitude: -118.4065,
  },
  "90211": {
    zipCode: "90211",
    city: "Beverly Hills",
    state: "CA",
    county: "Los Angeles",
    latitude: 34.0901,
    longitude: -118.4065,
  },
  "90212": {
    zipCode: "90212",
    city: "Beverly Hills",
    state: "CA",
    county: "Los Angeles",
    latitude: 34.0901,
    longitude: -118.4065,
  },
  "90001": {
    zipCode: "90001",
    city: "Los Angeles",
    state: "CA",
    county: "Los Angeles",
    latitude: 33.9731,
    longitude: -118.2479,
  },
  "90002": {
    zipCode: "90002",
    city: "Los Angeles",
    state: "CA",
    county: "Los Angeles",
    latitude: 33.9499,
    longitude: -118.2473,
  },
  "94102": {
    zipCode: "94102",
    city: "San Francisco",
    state: "CA",
    county: "San Francisco",
    latitude: 37.7849,
    longitude: -122.4194,
  },
  "94103": {
    zipCode: "94103",
    city: "San Francisco",
    state: "CA",
    county: "San Francisco",
    latitude: 37.7715,
    longitude: -122.4104,
  },
  "95101": {
    zipCode: "95101",
    city: "San Jose",
    state: "CA",
    county: "Santa Clara",
    latitude: 37.3361,
    longitude: -121.8905,
  },
  "92101": {
    zipCode: "92101",
    city: "San Diego",
    state: "CA",
    county: "San Diego",
    latitude: 32.7157,
    longitude: -117.1611,
  },

  // New York
  "10001": {
    zipCode: "10001",
    city: "New York",
    state: "NY",
    county: "New York",
    latitude: 40.7505,
    longitude: -73.9934,
  },
  "10002": {
    zipCode: "10002",
    city: "New York",
    state: "NY",
    county: "New York",
    latitude: 40.7156,
    longitude: -73.9874,
  },
  "10003": {
    zipCode: "10003",
    city: "New York",
    state: "NY",
    county: "New York",
    latitude: 40.731,
    longitude: -73.9896,
  },
  "10004": {
    zipCode: "10004",
    city: "New York",
    state: "NY",
    county: "New York",
    latitude: 40.7047,
    longitude: -74.0142,
  },
  "10005": {
    zipCode: "10005",
    city: "New York",
    state: "NY",
    county: "New York",
    latitude: 40.7061,
    longitude: -74.0087,
  },
  "14201": {
    zipCode: "14201",
    city: "Buffalo",
    state: "NY",
    county: "Erie",
    latitude: 42.8864,
    longitude: -78.8784,
  },
  "14202": {
    zipCode: "14202",
    city: "Buffalo",
    state: "NY",
    county: "Erie",
    latitude: 42.8864,
    longitude: -78.8784,
  },
  "12201": {
    zipCode: "12201",
    city: "Albany",
    state: "NY",
    county: "Albany",
    latitude: 42.6526,
    longitude: -73.7562,
  },

  // Texas
  "77001": {
    zipCode: "77001",
    city: "Houston",
    state: "TX",
    county: "Harris",
    latitude: 29.7604,
    longitude: -95.3698,
  },
  "77002": {
    zipCode: "77002",
    city: "Houston",
    state: "TX",
    county: "Harris",
    latitude: 29.7604,
    longitude: -95.3698,
  },
  "78701": {
    zipCode: "78701",
    city: "Austin",
    state: "TX",
    county: "Travis",
    latitude: 30.2672,
    longitude: -97.7431,
  },
  "78702": {
    zipCode: "78702",
    city: "Austin",
    state: "TX",
    county: "Travis",
    latitude: 30.2503,
    longitude: -97.7185,
  },
  "75201": {
    zipCode: "75201",
    city: "Dallas",
    state: "TX",
    county: "Dallas",
    latitude: 32.7767,
    longitude: -96.797,
  },
  "75202": {
    zipCode: "75202",
    city: "Dallas",
    state: "TX",
    county: "Dallas",
    latitude: 32.7767,
    longitude: -96.797,
  },
  "78201": {
    zipCode: "78201",
    city: "San Antonio",
    state: "TX",
    county: "Bexar",
    latitude: 29.4241,
    longitude: -98.4936,
  },

  // Florida
  "33101": {
    zipCode: "33101",
    city: "Miami",
    state: "FL",
    county: "Miami-Dade",
    latitude: 25.7617,
    longitude: -80.1918,
  },
  "33102": {
    zipCode: "33102",
    city: "Miami",
    state: "FL",
    county: "Miami-Dade",
    latitude: 25.7617,
    longitude: -80.1918,
  },
  "32801": {
    zipCode: "32801",
    city: "Orlando",
    state: "FL",
    county: "Orange",
    latitude: 28.5383,
    longitude: -81.3792,
  },
  "32802": {
    zipCode: "32802",
    city: "Orlando",
    state: "FL",
    county: "Orange",
    latitude: 28.5383,
    longitude: -81.3792,
  },
  "33601": {
    zipCode: "33601",
    city: "Tampa",
    state: "FL",
    county: "Hillsborough",
    latitude: 27.9506,
    longitude: -82.4572,
  },
  "32301": {
    zipCode: "32301",
    city: "Tallahassee",
    state: "FL",
    county: "Leon",
    latitude: 30.4518,
    longitude: -84.2807,
  },

  // Illinois
  "60601": {
    zipCode: "60601",
    city: "Chicago",
    state: "IL",
    county: "Cook",
    latitude: 41.8781,
    longitude: -87.6298,
  },
  "60602": {
    zipCode: "60602",
    city: "Chicago",
    state: "IL",
    county: "Cook",
    latitude: 41.8781,
    longitude: -87.6298,
  },
  "60603": {
    zipCode: "60603",
    city: "Chicago",
    state: "IL",
    county: "Cook",
    latitude: 41.8781,
    longitude: -87.6298,
  },
  "62701": {
    zipCode: "62701",
    city: "Springfield",
    state: "IL",
    county: "Sangamon",
    latitude: 39.7817,
    longitude: -89.6501,
  },

  // Washington
  "98101": {
    zipCode: "98101",
    city: "Seattle",
    state: "WA",
    county: "King",
    latitude: 47.6062,
    longitude: -122.3321,
  },
  "98102": {
    zipCode: "98102",
    city: "Seattle",
    state: "WA",
    county: "King",
    latitude: 47.6062,
    longitude: -122.3321,
  },
  "99201": {
    zipCode: "99201",
    city: "Spokane",
    state: "WA",
    county: "Spokane",
    latitude: 47.6588,
    longitude: -117.426,
  },

  // Add more ZIP codes for comprehensive coverage...
  // Massachusetts
  "02101": {
    zipCode: "02101",
    city: "Boston",
    state: "MA",
    county: "Suffolk",
    latitude: 42.3601,
    longitude: -71.0589,
  },
  "02102": {
    zipCode: "02102",
    city: "Boston",
    state: "MA",
    county: "Suffolk",
    latitude: 42.3601,
    longitude: -71.0589,
  },

  // Georgia
  "30301": {
    zipCode: "30301",
    city: "Atlanta",
    state: "GA",
    county: "Fulton",
    latitude: 33.749,
    longitude: -84.388,
  },
  "30302": {
    zipCode: "30302",
    city: "Atlanta",
    state: "GA",
    county: "Fulton",
    latitude: 33.749,
    longitude: -84.388,
  },

  // Pennsylvania
  "19101": {
    zipCode: "19101",
    city: "Philadelphia",
    state: "PA",
    county: "Philadelphia",
    latitude: 39.9526,
    longitude: -75.1652,
  },
  "19102": {
    zipCode: "19102",
    city: "Philadelphia",
    state: "PA",
    county: "Philadelphia",
    latitude: 39.9526,
    longitude: -75.1652,
  },

  // Ohio
  "43201": {
    zipCode: "43201",
    city: "Columbus",
    state: "OH",
    county: "Franklin",
    latitude: 39.9612,
    longitude: -82.9988,
  },
  "44101": {
    zipCode: "44101",
    city: "Cleveland",
    state: "OH",
    county: "Cuyahoga",
    latitude: 41.4993,
    longitude: -81.6944,
  },

  // Michigan
  "48201": {
    zipCode: "48201",
    city: "Detroit",
    state: "MI",
    county: "Wayne",
    latitude: 42.3314,
    longitude: -83.0458,
  },
  "48202": {
    zipCode: "48202",
    city: "Detroit",
    state: "MI",
    county: "Wayne",
    latitude: 42.3314,
    longitude: -83.0458,
  },

  // Arizona
  "85001": {
    zipCode: "85001",
    city: "Phoenix",
    state: "AZ",
    county: "Maricopa",
    latitude: 33.4484,
    longitude: -112.074,
  },
  "85701": {
    zipCode: "85701",
    city: "Tucson",
    state: "AZ",
    county: "Pima",
    latitude: 32.2217,
    longitude: -110.9265,
  },

  // North Carolina
  "28201": {
    zipCode: "28201",
    city: "Charlotte",
    state: "NC",
    county: "Mecklenburg",
    latitude: 35.2271,
    longitude: -80.8431,
  },
  "27601": {
    zipCode: "27601",
    city: "Raleigh",
    state: "NC",
    county: "Wake",
    latitude: 35.7796,
    longitude: -78.6382,
  },

  // Colorado
  "80201": {
    zipCode: "80201",
    city: "Denver",
    state: "CO",
    county: "Denver",
    latitude: 39.7392,
    longitude: -104.9903,
  },
  "80901": {
    zipCode: "80901",
    city: "Colorado Springs",
    state: "CO",
    county: "El Paso",
    latitude: 38.8339,
    longitude: -104.8214,
  },

  // Oregon
  "97201": {
    zipCode: "97201",
    city: "Portland",
    state: "OR",
    county: "Multnomah",
    latitude: 45.5152,
    longitude: -122.6784,
  },
  "97301": {
    zipCode: "97301",
    city: "Salem",
    state: "OR",
    county: "Marion",
    latitude: 44.9429,
    longitude: -123.0351,
  },

  // Nevada
  "89101": {
    zipCode: "89101",
    city: "Las Vegas",
    state: "NV",
    county: "Clark",
    latitude: 36.1699,
    longitude: -115.1398,
  },
  "89501": {
    zipCode: "89501",
    city: "Reno",
    state: "NV",
    county: "Washoe",
    latitude: 39.5296,
    longitude: -119.8138,
  },

  // Virginia
  "23229": {
    zipCode: "23229",
    city: "Richmond",
    state: "VA",
    county: "Henrico",
    latitude: 37.5407,
    longitude: -77.436,
  },
  "23451": {
    zipCode: "23451",
    city: "Virginia Beach",
    state: "VA",
    county: "Virginia Beach",
    latitude: 36.8529,
    longitude: -75.978,
  },

  // Maryland
  "21201": {
    zipCode: "21201",
    city: "Baltimore",
    state: "MD",
    county: "Baltimore",
    latitude: 39.2904,
    longitude: -76.6122,
  },
  "20001": {
    zipCode: "20001",
    city: "Washington",
    state: "DC",
    county: "District of Columbia",
    latitude: 38.9072,
    longitude: -77.0369,
  },

  // Wisconsin
  "53201": {
    zipCode: "53201",
    city: "Milwaukee",
    state: "WI",
    county: "Milwaukee",
    latitude: 43.0389,
    longitude: -87.9065,
  },
  "53701": {
    zipCode: "53701",
    city: "Madison",
    state: "WI",
    county: "Dane",
    latitude: 43.0731,
    longitude: -89.4012,
  },

  // Minnesota
  "55401": {
    zipCode: "55401",
    city: "Minneapolis",
    state: "MN",
    county: "Hennepin",
    latitude: 44.9778,
    longitude: -93.265,
  },
  "55101": {
    zipCode: "55101",
    city: "Saint Paul",
    state: "MN",
    county: "Ramsey",
    latitude: 44.9537,
    longitude: -93.09,
  },

  // Tennessee
  "37201": {
    zipCode: "37201",
    city: "Nashville",
    state: "TN",
    county: "Davidson",
    latitude: 36.1627,
    longitude: -86.7816,
  },
  "38101": {
    zipCode: "38101",
    city: "Memphis",
    state: "TN",
    county: "Shelby",
    latitude: 35.1495,
    longitude: -90.049,
  },

  // Missouri
  "63101": {
    zipCode: "63101",
    city: "Saint Louis",
    state: "MO",
    county: "St. Louis",
    latitude: 38.627,
    longitude: -90.1994,
  },
  "64108": {
    zipCode: "64108",
    city: "Kansas City",
    state: "MO",
    county: "Jackson",
    latitude: 39.0997,
    longitude: -94.5786,
  },

  // Indiana
  "46201": {
    zipCode: "46201",
    city: "Indianapolis",
    state: "IN",
    county: "Marion",
    latitude: 39.7684,
    longitude: -86.1581,
  },
  "46801": {
    zipCode: "46801",
    city: "Fort Wayne",
    state: "IN",
    county: "Allen",
    latitude: 41.0793,
    longitude: -85.1394,
  },

  // Louisiana
  "70112": {
    zipCode: "70112",
    city: "New Orleans",
    state: "LA",
    county: "Orleans",
    latitude: 29.9511,
    longitude: -90.0715,
  },
  "70801": {
    zipCode: "70801",
    city: "Baton Rouge",
    state: "LA",
    county: "East Baton Rouge",
    latitude: 30.4515,
    longitude: -91.1871,
  },

  // Kentucky
  "40201": {
    zipCode: "40201",
    city: "Louisville",
    state: "KY",
    county: "Jefferson",
    latitude: 38.2527,
    longitude: -85.7585,
  },
  "40501": {
    zipCode: "40501",
    city: "Lexington",
    state: "KY",
    county: "Fayette",
    latitude: 38.0406,
    longitude: -84.5037,
  },

  // South Carolina
  "29401": {
    zipCode: "29401",
    city: "Charleston",
    state: "SC",
    county: "Charleston",
    latitude: 32.7764,
    longitude: -79.9311,
  },
  "29201": {
    zipCode: "29201",
    city: "Columbia",
    state: "SC",
    county: "Richland",
    latitude: 34.0007,
    longitude: -81.0348,
  },

  // Alabama
  "35201": {
    zipCode: "35201",
    city: "Birmingham",
    state: "AL",
    county: "Jefferson",
    latitude: 33.5186,
    longitude: -86.8104,
  },
  "36101": {
    zipCode: "36101",
    city: "Montgomery",
    state: "AL",
    county: "Montgomery",
    latitude: 32.3617,
    longitude: -86.2792,
  },

  // Mississippi
  "39201": {
    zipCode: "39201",
    city: "Jackson",
    state: "MS",
    county: "Hinds",
    latitude: 32.2988,
    longitude: -90.1848,
  },
  "39501": {
    zipCode: "39501",
    city: "Gulfport",
    state: "MS",
    county: "Harrison",
    latitude: 30.3674,
    longitude: -89.0928,
  },

  // Arkansas
  "72201": {
    zipCode: "72201",
    city: "Little Rock",
    state: "AR",
    county: "Pulaski",
    latitude: 34.7465,
    longitude: -92.2896,
  },
  "72701": {
    zipCode: "72701",
    city: "Fayetteville",
    state: "AR",
    county: "Washington",
    latitude: 36.0726,
    longitude: -94.1574,
  },

  // Oklahoma
  "73101": {
    zipCode: "73101",
    city: "Oklahoma City",
    state: "OK",
    county: "Oklahoma",
    latitude: 35.4676,
    longitude: -97.5164,
  },
  "74101": {
    zipCode: "74101",
    city: "Tulsa",
    state: "OK",
    county: "Tulsa",
    latitude: 36.154,
    longitude: -95.9928,
  },

  // Kansas
  "67201": {
    zipCode: "67201",
    city: "Wichita",
    state: "KS",
    county: "Sedgwick",
    latitude: 37.6872,
    longitude: -97.3301,
  },
  "66101": {
    zipCode: "66101",
    city: "Kansas City",
    state: "KS",
    county: "Wyandotte",
    latitude: 39.1239,
    longitude: -94.743,
  },

  // Iowa
  "50301": {
    zipCode: "50301",
    city: "Des Moines",
    state: "IA",
    county: "Polk",
    latitude: 41.5868,
    longitude: -93.625,
  },
  "52401": {
    zipCode: "52401",
    city: "Cedar Rapids",
    state: "IA",
    county: "Linn",
    latitude: 41.9778,
    longitude: -91.6656,
  },

  // Nebraska
  "68101": {
    zipCode: "68101",
    city: "Omaha",
    state: "NE",
    county: "Douglas",
    latitude: 41.2565,
    longitude: -95.9345,
  },
  "68501": {
    zipCode: "68501",
    city: "Lincoln",
    state: "NE",
    county: "Lancaster",
    latitude: 40.8136,
    longitude: -96.7026,
  },

  // Utah
  "84101": {
    zipCode: "84101",
    city: "Salt Lake City",
    state: "UT",
    county: "Salt Lake",
    latitude: 40.7608,
    longitude: -111.891,
  },
  "84601": {
    zipCode: "84601",
    city: "Provo",
    state: "UT",
    county: "Utah",
    latitude: 40.2338,
    longitude: -111.6585,
  },

  // Idaho
  "83701": {
    zipCode: "83701",
    city: "Boise",
    state: "ID",
    county: "Ada",
    latitude: 43.615,
    longitude: -116.2023,
  },
  "83201": {
    zipCode: "83201",
    city: "Pocatello",
    state: "ID",
    county: "Bannock",
    latitude: 42.8713,
    longitude: -112.4455,
  },

  // Montana
  "59101": {
    zipCode: "59101",
    city: "Billings",
    state: "MT",
    county: "Yellowstone",
    latitude: 45.7833,
    longitude: -108.5007,
  },
  "59801": {
    zipCode: "59801",
    city: "Missoula",
    state: "MT",
    county: "Missoula",
    latitude: 46.8721,
    longitude: -113.994,
  },

  // Wyoming
  "82001": {
    zipCode: "82001",
    city: "Cheyenne",
    state: "WY",
    county: "Laramie",
    latitude: 41.14,
    longitude: -104.8197,
  },
  "82601": {
    zipCode: "82601",
    city: "Casper",
    state: "WY",
    county: "Natrona",
    latitude: 42.8666,
    longitude: -106.3131,
  },

  // North Dakota
  "58102": {
    zipCode: "58102",
    city: "Fargo",
    state: "ND",
    county: "Cass",
    latitude: 46.8772,
    longitude: -96.7898,
  },
  "58501": {
    zipCode: "58501",
    city: "Bismarck",
    state: "ND",
    county: "Burleigh",
    latitude: 46.8083,
    longitude: -100.7837,
  },

  // South Dakota
  "57101": {
    zipCode: "57101",
    city: "Sioux Falls",
    state: "SD",
    county: "Minnehaha",
    latitude: 43.5446,
    longitude: -96.7311,
  },
  "57701": {
    zipCode: "57701",
    city: "Rapid City",
    state: "SD",
    county: "Pennington",
    latitude: 44.0805,
    longitude: -103.231,
  },

  // New Mexico
  "87101": {
    zipCode: "87101",
    city: "Albuquerque",
    state: "NM",
    county: "Bernalillo",
    latitude: 35.0844,
    longitude: -106.6504,
  },
  "88001": {
    zipCode: "88001",
    city: "Las Cruces",
    state: "NM",
    county: "Doña Ana",
    latitude: 32.3199,
    longitude: -106.7637,
  },

  // Alaska
  "99501": {
    zipCode: "99501",
    city: "Anchorage",
    state: "AK",
    county: "Anchorage",
    latitude: 61.2181,
    longitude: -149.9003,
  },
  "99701": {
    zipCode: "99701",
    city: "Fairbanks",
    state: "AK",
    county: "Fairbanks North Star",
    latitude: 64.8378,
    longitude: -147.7164,
  },

  // Hawaii
  "96801": {
    zipCode: "96801",
    city: "Honolulu",
    state: "HI",
    county: "Honolulu",
    latitude: 21.3099,
    longitude: -157.8581,
  },
  "96720": {
    zipCode: "96720",
    city: "Hilo",
    state: "HI",
    county: "Hawaii",
    latitude: 19.7297,
    longitude: -155.09,
  },

  // Vermont
  "05401": {
    zipCode: "05401",
    city: "Burlington",
    state: "VT",
    county: "Chittenden",
    latitude: 44.4759,
    longitude: -73.2121,
  },
  "05601": {
    zipCode: "05601",
    city: "Montpelier",
    state: "VT",
    county: "Washington",
    latitude: 44.2601,
    longitude: -72.5806,
  },

  // New Hampshire
  "03101": {
    zipCode: "03101",
    city: "Manchester",
    state: "NH",
    county: "Hillsborough",
    latitude: 42.9956,
    longitude: -71.4548,
  },
  "03301": {
    zipCode: "03301",
    city: "Concord",
    state: "NH",
    county: "Merrimack",
    latitude: 43.2081,
    longitude: -71.5376,
  },

  // Maine
  "04101": {
    zipCode: "04101",
    city: "Portland",
    state: "ME",
    county: "Cumberland",
    latitude: 43.6591,
    longitude: -70.2568,
  },
  "04330": {
    zipCode: "04330",
    city: "Augusta",
    state: "ME",
    county: "Kennebec",
    latitude: 44.3106,
    longitude: -69.7795,
  },

  // Rhode Island
  "02901": {
    zipCode: "02901",
    city: "Providence",
    state: "RI",
    county: "Providence",
    latitude: 41.824,
    longitude: -71.4128,
  },
  "02886": {
    zipCode: "02886",
    city: "Warwick",
    state: "RI",
    county: "Kent",
    latitude: 41.7001,
    longitude: -71.4162,
  },

  // Connecticut
  "06101": {
    zipCode: "06101",
    city: "Hartford",
    state: "CT",
    county: "Hartford",
    latitude: 41.7658,
    longitude: -72.6734,
  },
  "06510": {
    zipCode: "06510",
    city: "New Haven",
    state: "CT",
    county: "New Haven",
    latitude: 41.3083,
    longitude: -72.9279,
  },

  // New Jersey
  "07101": {
    zipCode: "07101",
    city: "Newark",
    state: "NJ",
    county: "Essex",
    latitude: 40.7357,
    longitude: -74.1724,
  },
  "07302": {
    zipCode: "07302",
    city: "Jersey City",
    state: "NJ",
    county: "Hudson",
    latitude: 40.7178,
    longitude: -74.0431,
  },

  // Delaware
  "19801": {
    zipCode: "19801",
    city: "Wilmington",
    state: "DE",
    county: "New Castle",
    latitude: 39.7391,
    longitude: -75.5398,
  },
  "19901": {
    zipCode: "19901",
    city: "Dover",
    state: "DE",
    county: "Kent",
    latitude: 39.1612,
    longitude: -75.5264,
  },

  // West Virginia
  "25301": {
    zipCode: "25301",
    city: "Charleston",
    state: "WV",
    county: "Kanawha",
    latitude: 38.3498,
    longitude: -81.6326,
  },
  "25701": {
    zipCode: "25701",
    city: "Huntington",
    state: "WV",
    county: "Cabell",
    latitude: 38.4192,
    longitude: -82.4452,
  },
};

// Validation function
export function validateZipCode(
  zipCode: string,
  city: string,
  state: string,
): {
  isValid: boolean;
  suggestedCity?: string;
  suggestedState?: string;
  message?: string;
} {
  // Clean the ZIP code
  const cleanZip = zipCode.replace(/\D/g, "");

  if (cleanZip.length < 5) {
    return {
      isValid: false,
      message: "ZIP code must be at least 5 digits",
    };
  }

  // Check for 5-digit ZIP
  const zip5 = cleanZip.substring(0, 5);
  const zipData = ZIP_CODE_DATABASE[zip5];

  if (!zipData) {
    // ZIP not found in database - in production, this would call an API
    return {
      isValid: true, // We'll be lenient for unknown ZIPs
      message: "ZIP code not found in database, please verify",
    };
  }

  // Check if city and state match
  const cityMatch = city.toLowerCase() === zipData.city.toLowerCase();
  const stateMatch = state === zipData.state;

  if (cityMatch && stateMatch) {
    return {
      isValid: true,
      message: "ZIP code validated successfully",
    };
  }

  if (!cityMatch || !stateMatch) {
    return {
      isValid: false,
      suggestedCity: zipData.city,
      suggestedState: zipData.state,
      message: `ZIP code ${zipCode} corresponds to ${zipData.city}, ${zipData.state}`,
    };
  }

  return {
    isValid: true,
  };
}

// Get city and state from ZIP code
export function getCityStateFromZip(zipCode: string): {
  city?: string;
  state?: string;
  found: boolean;
} {
  const cleanZip = zipCode.replace(/\D/g, "");

  if (cleanZip.length < 5) {
    return { found: false };
  }

  const zip5 = cleanZip.substring(0, 5);
  const zipData = ZIP_CODE_DATABASE[zip5];

  if (zipData) {
    return {
      city: zipData.city,
      state: zipData.state,
      found: true,
    };
  }

  return { found: false };
}
