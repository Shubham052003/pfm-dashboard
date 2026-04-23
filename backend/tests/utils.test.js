const { categorizeTransaction } = require('../utils/categorize');

describe('Categorization Utility', () => {
  test('should categorize food correctly', () => {
    const result = categorizeTransaction('McDonalds');
    expect(result).toBe('Food');
  });

  test('should categorize transport correctly', () => {
    const result = categorizeTransaction('Uber Ride');
    expect(result).toBe('Transport');
  });
});