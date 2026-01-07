import { PricePipe } from './price.pipe';

describe('PricePipe', () => {
  let pipe: PricePipe;

  beforeEach(() => {
    pipe = new PricePipe();
  });

  it('should format price correctly', () => {
    expect(pipe.transform(500000)).toContain('₹');
  });

  it('should return dash for null', () => {
    expect(pipe.transform(null)).toBe('-');
  });
});
