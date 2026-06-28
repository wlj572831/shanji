export type Difficulty = "轻松" | "中等" | "困难";

export interface Mountain {
  id: string;
  name: string;
  alias: string[];
  province: string;
  city: string;
  county?: string;
  location: {
    lat: number;
    lng: number;
  };
  altitude: number;
  camera?: {
    height: number;
    pitch: number;
    heading: number;
    range: number;
  };
  marker?: {
    glow: boolean;
    size: "small" | "medium" | "large";
    colorLevel: "normal" | "high" | "snow" | "cultural";
  };
  type: string[];
  martialArts?: {
    sects: string[];
    note: string;
    nature?: "传统武术" | "文学意象" | "传统与文学交织";
    lore?: string[];
  };
  highlights?: string[];
  visitNote?: string;
  difficulty: Difficulty;
  suitableForBeginners: boolean;
  recommendedSeason: string[];
  recommendation: number;
  hiking: {
    mainRoute: string;
    distanceKm: number;
    elevationGainM: number;
    durationHours: string;
    startPoint: string;
    endPoint: string;
    isLoop: boolean;
    ticketRequired: boolean;
    reservationRequired: boolean;
    supplyPoints: string[];
    riskTips: string[];
    gearTips: string[];
  };
  culture: {
    summary: string;
    stories: string[];
    poems: Array<{
      title: string;
      author: string;
      dynasty: string;
      content: string;
      background: string;
    }>;
    figures: Array<{
      name: string;
      relation: string;
    }>;
    allusions: string[];
    significance: string;
  };
  description: string;
  coverImage: string;
  tags: string[];
}

export interface MountainFilters {
  query: string;
  province: string;
  type: string;
  difficulty: string;
  altitudeRange: string;
  distanceRange: string;
  beginnerOnly: boolean;
  hasPoems: boolean;
  hasFigures: boolean;
}
