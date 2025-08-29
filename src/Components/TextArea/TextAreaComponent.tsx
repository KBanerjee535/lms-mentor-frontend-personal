import { MantineRadius, Textarea } from '@mantine/core';

export default function TextAreaComponent({
  placeholder,
  label,
  size = 'lg',
  validator,
  disabled,
  className,
  onChange,
  radius
}: {
  readonly placeholder?: string;
  readonly label?: string;
  readonly size?: string;
  readonly validator?: any;
  readonly disabled?: boolean;
  readonly className?: string;
  readonly onChange?: () => void;
  readonly radius?: MantineRadius;
}) {
  return (
    <Textarea
      withAsterisk
      radius={radius}
      onChange={onChange}
      classNames={className}
      type='text'
      label={label}
      disabled={disabled}
      placeholder={placeholder}
      {...validator}
      className='mb-4'
      size={size}
      autosize
      minRows={5}
    />
  );
}
