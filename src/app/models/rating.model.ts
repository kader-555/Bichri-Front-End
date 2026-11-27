/** RatingSerializer response. Date fields use YYYY-MM-DD strings. */
export interface Rating {
  id: number;
  reviewer_id: number;
  seller_id: number;
  score: number;
  comment: string | null;
  created: string;
  updated: string;
}
