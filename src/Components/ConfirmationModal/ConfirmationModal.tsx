import { ReactNode } from 'react';

import ButtonComponent from 'Components/Button/ButtonComponent';
import { formStyles } from 'styles/formStyles';

export default function ConfirmationModal({
  onCancel,
  onSubmit,
  isLoading,
  title,
  description,
  buttonTitle,
  children,
  className,
  isSubmitButton = true,
  isCancelButton = true,
}: {
  readonly onCancel?: () => void;
  readonly onSubmit?: () => void;
  readonly isLoading?: boolean;
  readonly title: string;
  readonly description: string;
  readonly buttonTitle?: string;
  readonly children?: ReactNode;
  readonly className?: string;
  readonly isCancelButton?: boolean;
  isSubmitButton?: boolean;
}) {
  const { classes } = formStyles();
  return (
    <div
      className={`${className} ${
        isSubmitButton ? 'pb-12' : 'pb-4'
      } text-center text-xl `}>
      <div className={`font-semibold text-2xl lg:text-3xl`}>{title}</div>
      <div className={`${classes.formTextHeading} font-medium text-base pt-3`}>
        {description}
      </div>

      {children}

      <div className='flex justify-center mt-7'>
        {isCancelButton && (
          <ButtonComponent
            onClick={onCancel}
            className='mr-5'
            size='md'
            variant='default'>
            Cancel
          </ButtonComponent>
        )}
        {isSubmitButton && (
          <ButtonComponent
            loading={isLoading}
            size='md'
            onClick={onSubmit}>
            {buttonTitle}
          </ButtonComponent>
        )}
      </div>
    </div>
  );
}
