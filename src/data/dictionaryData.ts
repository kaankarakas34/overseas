import { DICTIONARY_TERMS as terms } from './dictionaryTerms.mjs';

export interface DictionaryTerm {
  slug: string;
  termTr: string;
  termEn: string;
  category: 'Strateji & Pazarlama' | 'Performans & Metrik' | 'Teknoloji & CRM' | 'SEO & Yapay Zekâ';
  shortAnswer: string; // 40-80 words Direct Answer format
  whyImportant: string; // Clinic and hospital perspective
  howMeasuredOrApplied: string; // Practical measurement or implementation
  relatedTerms: { term: string; slug: string }[];
  relatedService: { title: string; url: string; anchorText: string };
}

export const DICTIONARY_TERMS: DictionaryTerm[] = terms as DictionaryTerm[];
