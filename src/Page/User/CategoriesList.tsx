import { MultiSelect } from '@mantine/core';

import { SelectBox } from 'Page/Admin/Keywords/keyword.interface';
import useGetCategoryList from 'Page/SuperAdmin/Category/Hooks/useGetCategoryList';

export default function CategoriesList({
  setCategories,
}: {
  setCategories: React.Dispatch<React.SetStateAction<string[]>>;
}) {
  const { categories, setCategorySearch } = useGetCategoryList({});

  return (
    <div className='container mx-auto py-7 px-10'>
      <MultiSelect
        size='md'
        label='Categories'
        placeholder='Select Categories'
        onChange={(selected) => {
          setCategories(selected);
        }}
        searchable
        onSearchChange={setCategorySearch}
        data={categories?.categories.map(
          (e) =>
            ({
              value: e.id,
              label: e.name,
            } as SelectBox)
        )}
        nothingFoundMessage='Nothing found ...'
      />
    </div>
  );
}
