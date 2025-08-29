import { useEffect, useState } from 'react';

import { Keyword } from 'Page/Admin/Keywords/keyword.interface';
import { Category } from 'Page/SuperAdmin/Category/category.interface';

interface UniqueKeywordsCategoriesProps {
  courseKeywords?: Keyword[];
  courseCategories?: Category[];
  fetchedKeywords?: Keyword[];
  fetchedCategories?: Category[];
}

export function useUniqueKeywordsCategories({
  courseKeywords = [],
  courseCategories = [],
  fetchedKeywords = [],
  fetchedCategories = [],
}: UniqueKeywordsCategoriesProps) {
  const [uniqueKeywords, setUniqueKeywords] = useState<Keyword[]>([]);
  const [uniqueCategories, setUniqueCategories] = useState<Category[]>([]);

  useEffect(() => {
    if (courseKeywords.length && fetchedKeywords.length) {
      const combinedKeywords = [...courseKeywords, ...fetchedKeywords];

      // Remove duplicates by keyword id
      const uniqueKeywordMap = new Map<string, Keyword>();
      combinedKeywords.forEach((kw) => {
        if (!uniqueKeywordMap.has(kw.id as string)) {
          uniqueKeywordMap.set(kw.id as string, kw);
        }
      });

      setUniqueKeywords(Array.from(uniqueKeywordMap.values()));
    }
  }, [courseKeywords, fetchedKeywords]);

  useEffect(() => {
    if (courseCategories.length && fetchedCategories.length) {
      const combinedCategories = [...courseCategories, ...fetchedCategories];

      // Remove duplicates by category id
      const uniqueCategoryMap = new Map<string, Category>();
      combinedCategories.forEach((c) => {
        if (!uniqueCategoryMap.has(c.id as string)) {
          uniqueCategoryMap.set(c.id as string, c);
        }
      });

      setUniqueCategories(Array.from(uniqueCategoryMap.values()));
    }
  }, [courseCategories, fetchedCategories]);

  return {
    uniqueKeywords,
    uniqueCategories,
  };
}
