export type PlannerExcursionLink = {
  label: string;
  href?: string;
};

export type PortTimeTier = {
  minHours: number;
  maxHours: number | null;
  label: string;
  confidenceScore: number;
  confidenceLabel: string;
  confidenceMessage: string;
  excursions: readonly PlannerExcursionLink[];
  dayPlan: readonly string[];
  conversionNote?: string;
};

export type CruisePortDayPlannerConfig = {
  portName: string;
  heading: string;
  subtitle: string;
  supportingCopy: string;
  returnBufferNote: string;
  tiers: readonly PortTimeTier[];
};

export const nordfjordeidPortDayPlannerConfig: CruisePortDayPlannerConfig = {
  portName: "Nordfjordeid",
  heading: "Nordfjordeid port-day planner",
  subtitle: "Plan your shore excursions around your actual time in port.",
  supportingCopy:
    "Built specifically for cruise passengers visiting peaceful Nordfjordeid on Nordfjord.",
  returnBufferNote:
    "Always confirm your cruise line's official all-aboard time, as this may be earlier than the published departure time.",
  tiers: [
    {
      minHours: 0,
      maxHours: 3,
      label: "Under 3 hours",
      confidenceScore: 40,
      confidenceLabel: "Very Short Port Call",
      confidenceMessage:
        "Best suited to Viking heritage and village time near the harbour rather than longer countryside tours.",
      excursions: [
        {
          label: "Viking Heritage and Village Walk",
          href: "/excursions/viking-heritage-village-walk",
        },
        { label: "Harbour and village time" },
      ],
      dayPlan: [
        "Disembark promptly and stay within the compact Nordfjordeid village",
        "Walk the harbour and visit Sagastad Viking Centre if time allows",
        "Skip Briksdal Glacier and Mount Stranda routes on very short calls",
        "Be back at the gangway by your recommended return time",
      ],
    },
    {
      minHours: 3,
      maxHours: 4,
      label: "3 to 4 hours",
      confidenceScore: 65,
      confidenceLabel: "Good Short Port Call",
      confidenceMessage:
        "Enough time for Tvinnefossen waterfall scenery, Viking heritage, or a private highlights tour with comfortable margins.",
      excursions: [
        {
          label: "Tvinnefossen Waterfall and Scenic Countryside",
          href: "/excursions/tvinnefossen-waterfall",
        },
        {
          label: "Viking Heritage and Village Walk",
          href: "/excursions/viking-heritage-village-walk",
        },
        {
          label: "Private Nordfjordeid Highlights",
          href: "/excursions/private-nordfjordeid-highlights",
        },
      ],
      dayPlan: [
        "Arrive in Nordfjordeid and head to your excursion meeting point",
        "Morning or early afternoon: waterfall tour or Viking heritage walk",
        "Add brief harbour time only if return times are confirmed",
        "Keep 45 minutes before all aboard for pier access",
      ],
    },
    {
      minHours: 4,
      maxHours: 6,
      label: "4 to 6 hours",
      confidenceScore: 75,
      confidenceLabel: "Moderate Port Call",
      confidenceMessage:
        "Mount Stranda panoramic touring may fit if ship timing allows, alongside private highlights options.",
      excursions: [
        {
          label: "Mount Stranda and Panoramic Views if ship timing allows",
          href: "/excursions/mount-stranda-panoramic-views",
        },
        {
          label: "Private Nordfjordeid Highlights",
          href: "/excursions/private-nordfjordeid-highlights",
        },
      ],
      dayPlan: [
        "Confirm your excursion departure near Nordfjordeid village",
        "Morning: Mount Stranda scenic tour if your schedule clearly allows",
        "Otherwise choose private highlights or waterfall and Viking heritage",
        "Return to port by recommended return time",
      ],
    },
    {
      minHours: 6,
      maxHours: 8,
      label: "6 to 8 hours",
      confidenceScore: 90,
      confidenceLabel: "Strong Port Call",
      confidenceMessage:
        "Enough time for Briksdal Glacier Discovery or Mount Stranda panoramic touring when tickets and margins are confirmed. Hours alone do not prove both will fit with Sagastad.",
      excursions: [
        {
          label: "Briksdal Glacier Discovery",
          href: "/excursions/briksdal-glacier-discovery",
        },
        {
          label: "Mount Stranda and Panoramic Views",
          href: "/excursions/mount-stranda-panoramic-views",
        },
      ],
      dayPlan: [
        "Disembark early for glacier or scenic tour departures on busy cruise days",
        "Morning to afternoon: Briksdal Glacier or Mount Stranda day trip from Nordfjordeid",
        "Pack layers for mountain roads and glacier walking",
        "Allow 45 minutes before all aboard at Nordfjordeid pier",
      ],
    },
    {
      minHours: 8,
      maxHours: null,
      label: "8+ hours",
      confidenceScore: 95,
      confidenceLabel: "Excellent Full Day",
      confidenceMessage:
        "A long call still does not prove Briksdal and Sagastad will both fit as separate outings. Confirm each plan separately and keep the last hour near the pier.",
      conversionNote:
        "Treat stacking a full glacier day trip with extended village heritage as a stretch, not a default. Hours ashore cannot prove centre hours or coach operation.",
      excursions: [
        {
          label: "Briksdal Glacier Discovery",
          href: "/excursions/briksdal-glacier-discovery",
        },
        {
          label: "Private Nordfjordeid Highlights",
          href: "/excursions/private-nordfjordeid-highlights",
        },
        { label: "Relaxed village and Viking heritage time" },
      ],
      dayPlan: [
        "Arrive early and confirm your first excursion departure",
        "Morning: Briksdal Glacier Discovery day trip from Nordfjordeid, or stay local for Sagastad",
        "Midday: Lunch in Nordfjordeid village or at a scenic stop",
        "Afternoon: Private highlights or Sagastad and harbour time only if margins remain",
        "Keep the final hour free near the cruise port for a calm return to ship",
      ],
    },
  ],
};

export const plannerInterestGroups = [
  {
    title: "Active",
    items: [
      {
        label: "Briksdal Glacier Discovery",
        href: "/excursions/briksdal-glacier-discovery",
      },
    ],
  },
  {
    title: "Easy walking",
    items: [
      {
        label: "Viking Heritage and Village Walk",
        href: "/excursions/viking-heritage-village-walk",
      },
      {
        label: "Tvinnefossen Waterfall and Scenic Countryside",
        href: "/excursions/tvinnefossen-waterfall",
      },
    ],
  },
  {
    title: "Private",
    items: [
      {
        label: "Private Nordfjordeid Highlights Tour",
        href: "/excursions/private-nordfjordeid-highlights",
      },
    ],
  },
] as const;

export const RECOMMENDED_RETURN_BUFFER_MINUTES = 45;
export const LATEST_COMFORTABLE_RETURN_BUFFER_MINUTES = 30;

export function parseTimeToMinutes(time: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim());

  if (!match) {
    return null;
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours > 23 || minutes > 59) {
    return null;
  }

  return hours * 60 + minutes;
}

export function formatTimeLabel(time: string): string {
  const minutes = parseTimeToMinutes(time);
  if (minutes === null) {
    return time;
  }

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

export function subtractMinutesFromTime(
  time: string,
  subtractMinutes: number,
): string | null {
  const totalMinutes = parseTimeToMinutes(time);
  if (totalMinutes === null) {
    return null;
  }

  let result = totalMinutes - subtractMinutes;
  if (result < 0) {
    result += 24 * 60;
  }

  const hours = Math.floor(result / 60) % 24;
  const minutes = result % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function calculatePortMinutes(
  arrival: string,
  departure: string,
): number | null {
  const arrivalMinutes = parseTimeToMinutes(arrival);
  const departureMinutes = parseTimeToMinutes(departure);

  if (arrivalMinutes === null || departureMinutes === null) {
    return null;
  }

  let diff = departureMinutes - arrivalMinutes;

  if (diff <= 0) {
    diff += 24 * 60;
  }

  return diff;
}

export function formatPortDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes} minute${minutes === 1 ? "" : "s"}`;
  }

  if (minutes === 0) {
    return `${hours} hour${hours === 1 ? "" : "s"}`;
  }

  return `${hours} hour${hours === 1 ? "" : "s"} ${minutes} minute${minutes === 1 ? "" : "s"}`;
}

export function getTierForPortMinutes(
  totalMinutes: number,
  tiers: readonly PortTimeTier[],
): PortTimeTier {
  const hours = totalMinutes / 60;

  return (
    tiers.find((tier) => {
      const meetsMinimum = hours >= tier.minHours;
      const belowMaximum = tier.maxHours === null || hours < tier.maxHours;
      return meetsMinimum && belowMaximum;
    }) ?? tiers[tiers.length - 1]
  );
}

export function getReturnGuidance(departure: string) {
  return {
    departureLabel: formatTimeLabel(departure),
    recommendedReturn: subtractMinutesFromTime(
      departure,
      RECOMMENDED_RETURN_BUFFER_MINUTES,
    ),
    latestComfortableReturn: subtractMinutesFromTime(
      departure,
      LATEST_COMFORTABLE_RETURN_BUFFER_MINUTES,
    ),
  };
}

export function getConfidenceTone(score: number): {
  badge: string;
  bar: string;
} {
  if (score >= 90) {
    return { badge: "bg-emerald-100 text-emerald-800", bar: "bg-emerald-500" };
  }
  if (score >= 65) {
    return { badge: "bg-amber-100 text-amber-800", bar: "bg-amber-500" };
  }
  return { badge: "bg-orange-100 text-orange-800", bar: "bg-orange-500" };
}
