/** CategorySerializer response. parent_id contains the parent category ID. */
export interface Category {
  id: number;
  name: string;
  parent_id: number | null;
  /** Bootstrap Icons name without the "bi-" prefix (e.g. "car-front"). May be empty. */
  icon: string;
}

/** A category with its depth in the tree (0 = main category). */
export interface CategoryOption {
  category: Category;
  depth: number;
}

/**
 * Flattens the flat API list into tree order: each parent followed by its
 * subcategories (any depth). Used to indent subcategories in a <select>.
 */
export function categoryTree(categories: Category[]): CategoryOption[] {
  const children = new Map<number | null, Category[]>();
  for (const c of categories) {
    const list = children.get(c.parent_id) ?? [];
    list.push(c);
    children.set(c.parent_id, list);
  }
  const ids = new Set(categories.map((c) => c.id));
  const result: CategoryOption[] = [];
  const seen = new Set<number>();
  const walk = (parent: number | null, depth: number) => {
    for (const category of children.get(parent) ?? []) {
      if (seen.has(category.id)) continue; // guard against bad data (cycles)
      seen.add(category.id);
      result.push({ category, depth });
      walk(category.id, depth + 1);
    }
  };
  // Roots: no parent, or a parent that isn't in the list.
  for (const c of categories) {
    if (c.parent_id === null || !ids.has(c.parent_id)) {
      if (!seen.has(c.id)) {
        seen.add(c.id);
        result.push({ category: c, depth: 0 });
        walk(c.id, 1);
      }
    }
  }
  return result;
}
