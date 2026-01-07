export function createEmptyVehicleForm() {
  return {
    name: '',
    model: '',
    year: null,
    price: null,
    currency: 'INR',
    inStock: true,
    ageInShowroom: '',

    shortDescription: '',
    detailedDescription: '',

    images: '',
    features: '',

    specification: {
      engine: '',
      power: '',
      torque: '',
      fuelType: '',
      transmission: '',
      mileage: '',
      topSpeed: '',
      acceleration: '',
      seating: null,
      bodyType: '',
      drivetrain: '',
    },

    dimension: {
      length: '',
      width: '',
      height: '',
      wheelbase: '',
      bootSpace: '',
    },
  };
}
