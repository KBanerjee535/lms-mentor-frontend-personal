import { ChangeEvent, useId, useState } from 'react';
import {
  CloseButton,
  Input,
  MantineRadius,
  MantineSize,
  MantineSpacing,
} from '@mantine/core';
import { IoSearchOutline } from 'react-icons/io5';

export default function SearchField({
  onChange,
  placeHolder,
  radius,
  className,
  marginTop,
  size,
}: {
  readonly onChange: (e: string) => void;
  readonly placeHolder?: string;
  readonly radius?: MantineRadius;
  readonly className?: string;
  readonly marginTop?: MantineSpacing;
  readonly size?: MantineSize;
}) {
  const [searchValue, setSearchValue] = useState('');

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setSearchValue(value);
    onChange(value);
  };

  const clearInput = () => {
    setSearchValue('');
    onChange('');
  };

  return (
    <div className={`${className && className}`}>
      <Input
        value={searchValue}
        radius={radius}
        onChange={handleInputChange}
        rightSectionPointerEvents='all'
        mt={marginTop}
        size={size}
        name={useId()}
        placeholder={placeHolder ?? 'Search ...'}
        rightSection={
          searchValue ? (
            <CloseButton
              aria-label='Clear input'
              onClick={clearInput}
            />
          ) : (
            <IoSearchOutline className='w-5 h-5' />
          )
        }
      />
    </div>
  );
}
