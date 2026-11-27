/** CategorySerializer response. parent_id contains the parent category ID. */
export interface Category {
  id: number;
  name: string;
  parent_id: number | null;
}
