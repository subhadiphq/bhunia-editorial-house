// Optional verified presentation data; absence is never a specification or availability claim.
export interface Measurement {
  label: string;
  cm: number;
}
export interface PiecePrice {
  amount: number;
  currency: string;
  approved: boolean;
}
interface SpecificationBase {
  measurements?: Measurement[];
  care?: string;
}
export type PieceSpecifications =
  | (SpecificationBase & {
      department: "men" | "women";
      sizes?: string[];
      silhouette?: string;
      fitNotes?: string;
      modelInformation?: string;
    })
  | (SpecificationBase & {
      department: "bags";
      carry?: string;
      capacity?: string;
      compartments?: string;
      weight?: string;
      hardware?: string;
      materials?: string;
    })
  | (SpecificationBase & {
      department: "accessories";
      materialFinish?: string;
      function?: string;
      compatibility?: string;
    })
  | (SpecificationBase & {
      department: "footwear";
      measurementGuidance?: string;
      sizeChart?: { size: string; footLengthCm: number }[];
      fit?: string;
      sole?: string;
      upper?: string;
      construction?: string;
    });
export interface PieceDetailFields {
  description?: string;
  creativeDirection?: {
    approach?: string;
    form?: string;
    context?: string;
  };
  craftsmanship?: {
    composition?: string;
    lining?: string;
    hardware?: string;
    finishes?: string;
    origin?: string;
    construction?: string;
    techniques?: string;
    qualityDetails?: string;
  };
  use?: {
    function?: string;
    comfort?: string;
    movement?: string;
    care?: string;
  };
  specifications?: PieceSpecifications;
  price?: PiecePrice;
  access?: {
    approved: boolean;
    legallyReady: boolean;
    status:
      | "Presented"
      | "Application Open"
      | "Application Closed"
      | "Allocation in Progress"
      | "Fully Allocated"
      | "Archived";
    information?: string;
  };
  relatedPieceSlugs?: string[];
  journalSlugs?: string[];
}
export const specificationScopes = {
  men: [
    "Available sizes",
    "Garment measurements",
    "Fit / silhouette",
    "Fit notes",
    "Model information",
    "Garment care",
  ],
  women: [
    "Available sizes",
    "Garment measurements",
    "Fit / silhouette",
    "Fit notes",
    "Model information",
    "Garment care",
  ],
  bags: [
    "Dimensions",
    "Strap / carry details",
    "Capacity / storage",
    "Pockets / compartments",
    "Weight",
    "Hardware",
    "Materials",
    "Care",
  ],
  accessories: ["Dimensions", "Material / finish", "Function", "Compatibility", "Care"],
  footwear: [
    "Foot measurement guidance",
    "Size chart",
    "Fit",
    "Sole",
    "Upper",
    "Construction",
    "Care",
  ],
} as const;
