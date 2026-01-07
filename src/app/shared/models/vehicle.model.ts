export type Vehicle = {
  id: number;
  name: string;
  model?: string;
  year?: number;
  images: string[];
  price?: number;
  currency?: string;
  ageInShowroom?: string;
  inStock?: boolean;
  shortDescription?: string;
  specification?: {
    engine?: string;
    power?: string;
    torque?: string;
    fuelType?: string;
    transmission?: string;
    mileage?: string;
    topSpeed?: string;
    acceleration?: string;
    seating?: number;
    bodyType?: string;
    drivetrain?: string;
    [k: string]: string | number | undefined;
  };
  dimension?: {
    length?: string;
    width?: string;
    height?: string;
    wheelbase?: string;
    bootSpace?: string;
    [k: string]: string | undefined;
  };
  features?: string[];
  detailedDescription?: string;
};
