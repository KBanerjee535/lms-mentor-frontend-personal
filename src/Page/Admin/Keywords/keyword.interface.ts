export interface Keyword {
  id?: string;
  keyword: string;
}
export interface KeywordResponses {
  keyword: Keyword[];
  total: number;
}

export interface SelectBox {
  value: string;
  label: string;
}
