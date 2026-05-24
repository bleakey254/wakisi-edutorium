/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  issue: string;
  author: string;
  readTime: string;
  summary: string;
  content: string[]; // split by paragraphs for rich rendering
  pullQuote?: string;
  imageUrl?: string;
  accentColor?: string;
}

export interface Designer {
  id: string;
  name: string;
  discipline: string;
  location: string;
  bio: string;
  philosophy: string;
  works: string[];
  quote: string;
}

export interface Edition {
  id: string;
  number: string;
  season: string;
  year: string;
  title: string;
  price: number;
  isAvailable: boolean;
}
