import { TextInput } from '@mantine/core';
import { formStyles } from 'styles/formStyles';

export default function TextFieldComponent({
  icon,
  placeholder,
  type = 'text',
  validator,
  label,
  size = 'lg',
  classNames,
  disable,
  value,
  isFloatingLabel,
  floatingLabel,
  styles,
}: {
  icon?: JSX.Element;
  placeholder: string;
  type?: 'text' | 'password';
  validator?: any;
  label?: string;
  size?: string;
  classNames?: any;
  disable?: boolean;
  value?: string;
  isFloatingLabel?: boolean;
  floatingLabel?: string;
  styles?: any;
}) {
  const { classes } = formStyles();
  return (
    <div className='relative'>
      {isFloatingLabel && (
        <label
          className={`absolute left-2 -top-2.5 ${classes.inputLabel} text-sm font-medium transition-all duration-200 z-10 mx-1.5 px-1`}>
          {floatingLabel}
        </label>
      )}

      <TextInput
        withAsterisk
        value={value}
        disabled={disable}
        type={type}
        label={label}
        placeholder={placeholder}
        rightSection={icon}
        {...validator}
        className={`mb-4`}
        size={size}
        styles={styles}
        classNames={classNames}
      />
    </div>
  );
}
