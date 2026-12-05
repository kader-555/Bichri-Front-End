import { categoryTree, type Category } from './category.model';

const cat = (id: number, parent_id: number | null): Category => ({ id, name: `c${id}`, parent_id, icon: '' });

describe('categoryTree', () => {
  it('puts each parent before its children, with depth', () => {
    const tree = categoryTree([cat(3, 1), cat(1, null), cat(2, null), cat(4, 3), cat(5, 2)]);
    expect(tree.map((o) => [o.category.id, o.depth])).toEqual([
      [1, 0],
      [3, 1],
      [4, 2],
      [2, 0],
      [5, 1],
    ]);
  });

  it('treats a category whose parent is missing as a root', () => {
    const tree = categoryTree([cat(8, 99), cat(9, 8)]);
    expect(tree.map((o) => [o.category.id, o.depth])).toEqual([
      [8, 0],
      [9, 1],
    ]);
  });

  it('lists every category once, even with a cycle', () => {
    const tree = categoryTree([cat(1, null), cat(2, 3), cat(3, 2)]);
    expect(tree.map((o) => o.category.id)).toEqual([1]);
  });

  it('returns an empty list for no categories', () => {
    expect(categoryTree([])).toEqual([]);
  });
});
