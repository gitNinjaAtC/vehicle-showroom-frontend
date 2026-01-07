// vehicle.mapper.ts
import { Vehicle } from '../models/vehicle.model';
import { VehicleForm } from '../models/vehicle-form.model';

export function mapVehicleToForm(vehicle: Vehicle): VehicleForm {
  return {
    name: vehicle.name,
    model: vehicle.model ?? '',
    year: vehicle.year ?? null,
    price: vehicle.price ?? null,
    currency: vehicle.currency ?? 'INR',
    ageInShowroom: vehicle.ageInShowroom ?? '',
    inStock: vehicle.inStock ?? true,

    shortDescription: vehicle.shortDescription ?? '',
    detailedDescription: vehicle.detailedDescription ?? '',

    images: vehicle.images.join(', '),
    features: vehicle.features?.join(', ') ?? '',

    specification: {
      engine: vehicle.specification?.engine ?? '',
      power: vehicle.specification?.power ?? '',
      torque: vehicle.specification?.torque ?? '',
      fuelType: vehicle.specification?.fuelType ?? '',
      transmission: vehicle.specification?.transmission ?? '',
      mileage: vehicle.specification?.mileage ?? '',
      topSpeed: vehicle.specification?.topSpeed ?? '',
      acceleration: vehicle.specification?.acceleration ?? '',
      seating: vehicle.specification?.seating ?? null,
      bodyType: vehicle.specification?.bodyType ?? '',
      drivetrain: vehicle.specification?.drivetrain ?? '',
    },

    dimension: {
      length: vehicle.dimension?.length ?? '',
      width: vehicle.dimension?.width ?? '',
      height: vehicle.dimension?.height ?? '',
      wheelbase: vehicle.dimension?.wheelbase ?? '',
      bootSpace: vehicle.dimension?.bootSpace ?? '',
    },
  };
}

export function mapFormToPayload(form: VehicleForm) {
  return {
    ...form,
    images: form.images.split(',').map((i) => i.trim()),
    features: form.features.split(',').map((f) => f.trim()),
  };
}
