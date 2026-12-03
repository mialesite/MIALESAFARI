export type MigrationPhase = "calving" | "westward" | "crossing" | "return";

export type MigrationMonth = {
  index: number;
  short: string;
  name: string;
  phase: MigrationPhase;
  title: string;
  location: string;
  blurb: string;
  signals: [string, string, string];
  crossings: ("mara" | "grumeti")[];
};

export const PHASE_LABEL: Record<MigrationPhase, string> = {
  calving: "Calving season",
  westward: "Heading west",
  crossing: "River crossings",
  return: "Moving south",
};

export const PHASE_COLOUR: Record<MigrationPhase, string> = {
  calving: "#C4633F",
  westward: "#B68D40",
  crossing: "#4E7C74",
  return: "#8FA98C",
};

export const CROSSING_LABEL = {
  mara: "Mara River crossing",
  grumeti: "Grumeti River crossing",
} as const;

/**
 * The loop the herds work through between the Serengeti and the Maasai Mara.
 * Positions are indicative: the rain decides the timing, not the calendar.
 */
export const MIGRATION_MONTHS: MigrationMonth[] = [
  {
    index: 0,
    short: "Jan",
    name: "January",
    phase: "calving",
    title: "Short-grass plains of the south east",
    location: "Ndutu and the southern Serengeti",
    blurb: "The rains are done and the grass is short. The herds settle on the southern plains and the first calving begins, a few weeks ahead of the peak.",
    signals: ["First calves on the open plains", "Predators spread thin across the south", "Clear skies, hard midday light"],
    crossings: [],
  },
  {
    index: 1,
    short: "Feb",
    name: "February",
    phase: "calving",
    title: "Ndutu, Rotima and the Gol plains",
    location: "Southern plains and the Ngorongoro highlands edge",
    blurb: "Calving reaches its peak and almost every calf is dropped inside a fortnight. With the herds standing still, the big cats hunt in the open all day.",
    signals: ["Highest calving density of the year", "Cheetah on the open plains, lions in the acacia", "Night drives on hard packed ground"],
    crossings: [],
  },  {
    index: 2,
    short: "Mar",
    name: "March",
    phase: "calving",
    title: "The plains start to empty",
    location: "South east Serengeti, towards the Duwe corridor",
    blurb: "The long rains arrive and the calves are strong enough to walk. The herds drift off the southern plains and turn towards the western grass.",
    signals: ["Green flush on the plains", "Young calves moving for the first time", "Migration safaris at their quietest"],
    crossings: [],
  },
  {
    index: 3,
    short: "Apr",
    name: "April",
    phase: "westward",
    title: "Long rains, herds in the west",
    location: "Sasumya and the Ikoroni, western Serengeti",
    blurb: "Rain pushes the herds across the western grass toward the Grumeti. Rivers rise, some tracks soften, and the parks are almost empty of vehicles.",
    signals: ["Peak green season photography", "Waterfalls and flooded valleys", "Lowest visitor numbers of the year"],
    crossings: ["grumeti"],
  },
  {
    index: 4,
    short: "May",
    name: "May",
    phase: "westward",
    title: "Gathering on the Grumeti",
    location: "Grumeti and Ikoroge, Western Corridor",
    blurb: "The herds mass along the Grumeti River before they push north. Crocodiles hold the pools below the falls, and the crossings begin in earnest.",
    signals: ["Grumeti crossings open", "Dense herd concentrations on the river line", "Rivers still high from the long rains"],
    crossings: ["grumeti"],
  },
  {
    index: 5,
    short: "Jun",
    name: "June",
    phase: "crossing",
    title: "North through the Western Corridor",
    location: "Morukuru and the corridor north of the Grumeti",
    blurb: "Having crossed, the herds work north through the corridor in a long column. Dry season starts and the woodlands begin to open out.",
    signals: ["Corridor camps at their best", "Second calving on the move", "First dry season dust in the air"],
    crossings: ["grumeti"],
  },
  {
    index: 6,
    short: "Jul",
    name: "July",
    phase: "crossing",
    title: "The turn towards the Mara",
    location: "Seronera up through Lobo, northern Serengeti",
    blurb: "The column reaches the north. The first herds test the Mara River, and the Kogatende end of the park fills with animals and predators.",
    signals: ["Mara crossings begin, timing varies by water level", "Big cat activity in the northern woodlands", "Cold mornings, hot afternoons"],
    crossings: ["mara"],
  },
  {
    index: 7,
    short: "Aug",
    name: "August",
    phase: "crossing",
    title: "Crossing season in full",
    location: "Kogatende, the Mara River and beyond into the Maasai Mara",
    blurb: "The river crossings are the loudest event in the calendar. Herds gather on the banks, refuse, gather again, then run. Most days the animals are on the move twice.",
    signals: ["Daily Mara crossings", "Crocodile and hippo pressure at every pool", "Peak season, book the north well ahead"],
    crossings: ["mara"],
  },
  {
    index: 8,
    short: "Sep",
    name: "September",
    phase: "crossing",
    title: "Grazing the north",
    location: "Northern Serengeti and the Mara plains",
    blurb: "The herds spread across the north to graze rather than march. Crossings continue on both sides of the border while the grass holds.",
    signals: ["River crossings still running", "Best leopard sightings in the Lagaja woodlands", "Dry, hot and very clear"],
    crossings: ["mara"],
  },
  {
    index: 9,
    short: "Oct",
    name: "October",
    phase: "return",
    title: "The turn south",
    location: "Lobo and Seronera, central Serengeti",
    blurb: "With the north grazed out and the rains still weeks away, the herds begin to filter back south through the central Serengeti.",
    signals: ["Herds spread across the Seronera valleys", "Seronera rivers running low", "Empty camps before the short rains"],
    crossings: ["mara"],
  },
  {
    index: 10,
    short: "Nov",
    name: "November",
    phase: "return",
    title: "Short rains bring the herds home",
    location: "Sininja and the southern Serengeti",
    blurb: "The short rains start and pull the migration the rest of the way south. Storm light over the kopjes, and the grass greens within days.",
    signals: ["Short rains, usually afternoon storms", "Herds moving fast on fresh grass", "Bird life returns in numbers"],
    crossings: [],
  },
  {
    index: 11,
    short: "Dec",
    name: "December",
    phase: "calving",
    title: "Back on the plains",
    location: "Ndutu and the southern plains",
    blurb: "The loop closes. The herds are back on the short grass of the south east, the first calves arrive, and the whole cycle starts again.",
    signals: ["Calving begins again", "Green plains and predator concentration", "Christmas and New Year weeks are busy"],
    crossings: [],
  },
];
