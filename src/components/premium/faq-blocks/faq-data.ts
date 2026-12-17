export type FaqItem = {
  /** Unique key used to track which questions are open. */
  id: string;
  /** Question shown as the row title. */
  question: string;
  /** Answer text revealed when the row opens. */
  answer: string;
  /** Optional topic label. */
  category?: string;
};
