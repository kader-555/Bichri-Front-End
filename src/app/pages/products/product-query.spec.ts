import { convertToParamMap } from '@angular/router';
import { readFilters } from './product-query';

describe('readFilters', () => {
  it('reads valid query params', () => {
    const filters = readFilters(
      convertToParamMap({
        search: '  هاتف ',
        category: '3',
        city: '2',
        min_price: '0',
        max_price: '1500',
        is_available: 'true',
        ordering: '-price',
        page: '4',
      }),
    );
    expect(filters).toEqual({
      search: 'هاتف',
      category: 3,
      city: 2,
      min_price: 0,
      max_price: 1500,
      is_available: true,
      ordering: '-price',
      page: 4,
    });
  });

  it('drops invalid values', () => {
    const filters = readFilters(
      convertToParamMap({
        search: '   ',
        category: 'abc',
        city: '-1',
        min_price: '-5',
        max_price: 'x',
        is_available: 'yes',
        ordering: 'title',
        page: '1.5',
      }),
    );
    expect(filters).toEqual({
      search: undefined,
      category: undefined,
      city: undefined,
      min_price: undefined,
      max_price: undefined,
      is_available: undefined,
      ordering: undefined,
      page: undefined,
    });
  });

  it('returns only undefined values for empty params', () => {
    const filters = readFilters(convertToParamMap({}));
    expect(Object.values(filters).every((v) => v === undefined)).toBe(true);
  });
});
