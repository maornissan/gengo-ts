/**
 * Target language entry in glossary
 */
export type TargetLanguage = [number, string];

/**
 * Glossary details
 */
export interface Glossary {
  id: number;
  customer_user_id: number;
  source_language_id: number;
  source_language_code: string;
  target_languages: TargetLanguage[];
  is_public: boolean;
  unit_count: number;
  title: string;
  description: string | null;
  status: number;
  ctime: string;
}
