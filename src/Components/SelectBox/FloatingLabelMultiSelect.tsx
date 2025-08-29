import { MantineSize, MultiSelect } from '@mantine/core';

import { SelectBox } from 'Page/Admin/Keywords/keyword.interface';
import { formStyles } from 'styles/formStyles';

interface FloatingLabelMultiSelectProps {
  label: string;
  placeholder: string;
  data: SelectBox[] | undefined;
  onSearchChange?: (value: string) => void | undefined;
  searchable?: boolean;
  classNames?: {
    input?: string;
    label?: string;
  };
  validator: any;
  size?: MantineSize;
  styles?: any;
}

export default function FloatingLabelMultiSelect({
  label,
  placeholder,
  data,
  onSearchChange,
  classNames,
  validator,
  size = 'lg',
  styles,
}: FloatingLabelMultiSelectProps) {
  const { classes } = formStyles();
  return (
    <div className='relative'>
      <label
        className={`absolute left-2 -top-2.5 ${classes.inputLabel} text-sm font-medium transition-all duration-200 z-10 mx-1.5 px-1`}>
        {label}
      </label>
      <MultiSelect
        {...validator}
        size={size}
        searchable
        data={data}
        placeholder={placeholder}
        styles={styles}
        onSearchChange={onSearchChange}
        classNames={{
          input: `${classNames?.input} focus:ring-blue-500 focus:border-blue-500`,
          label: `${classNames?.label}text-gray-700 font-medium`,
        }}
      />
    </div>
  );
}
