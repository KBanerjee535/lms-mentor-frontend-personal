import { ReactNode } from 'react';

export default function ContentFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`${className} px-8 lg:px-12`}>{children}</div>;
}
