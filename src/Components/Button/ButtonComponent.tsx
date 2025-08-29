import {
  Button,
  ButtonVariant,
  DefaultMantineColor,
  MantineSize,
  MantineSpacing,
} from '@mantine/core';
import { ReactNode } from 'react';

export default function ButtonComponent({
  onClick,
  loading,
  color,
  variant,
  children,
  className,
  testId,
  type,
  size,
  fullWidth,
  mt,
}: {
  onClick?: () => void;
  loading?: boolean;
  type?: 'submit' | 'button';
  color?: DefaultMantineColor | undefined;
  className?: string;
  children: ReactNode;
  testId?: string;
  variant?: ButtonVariant;
  size?: MantineSize;
  fullWidth?: boolean;
  mt?: MantineSpacing;
}) {
  return (
    <Button
      fullWidth={fullWidth}
      size={size}
      loading={loading}
      loaderProps={{ type: 'oval' }}
      data-test-id={testId}
      className={className}
      color={color}
      type={type}
      variant={variant}
      mt={mt}
      onClick={onClick && onClick}>
      {children}
    </Button>
  );
}
