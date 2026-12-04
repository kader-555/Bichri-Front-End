/** RatingSerializer response. Date fields use YYYY-MM-DD strings. */
export interface Rating {
  id: number;
  reviewer_id: number;
  /** Full name of the reviewer, or their username when no name is set. */
  reviewer_name: string;
  seller_id: number;
  score: number;
  comment: string | null;
  created: string;
  updated: string;
}
