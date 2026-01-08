/**
 * Note Type Definition
 * Shared type for both client and server components
 */
export interface INote {
  _id: string;
  title: string;
  content: string;
  createdAt: Date | string;
}
