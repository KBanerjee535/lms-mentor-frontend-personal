import { Skeleton } from '@mantine/core';

export default function NotificationSkeleton() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className='px-6 mb-5'>
          <Skeleton
            height={40}
            width='100%'
          />
        </div>
      ))}
    </>
  );
}
