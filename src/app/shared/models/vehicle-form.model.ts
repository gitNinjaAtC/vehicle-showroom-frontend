// vehicle-form.model.ts
export type VehicleForm = {
  name: string;
  model: string;
  year: number | null;
  price: number | null;
  currency: string;
  ageInShowroom: string;
  inStock: boolean;

  shortDescription: string;
  detailedDescription: string;

  images: string; // comma-separated
  features: string;

  specification: {
    engine: string;
    power: string;
    torque: string;
    fuelType: string;
    transmission: string;
    mileage: string;
    topSpeed: string;
    acceleration: string;
    seating: number | null;
    bodyType: string;
    drivetrain: string;
  };

  dimension: {
    length: string;
    width: string;
    height: string;
    wheelbase: string;
    bootSpace: string;
  };
};
