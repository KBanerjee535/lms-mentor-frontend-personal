import { Skeleton } from '@mantine/core';

export default function SkeletonForKeywordForm() {
  return (
    <div className='mt-3'>
      <Skeleton height={40} />

      <div className='mt-8 mb-5 w-1/3'>
        <Skeleton height={35} />
      </div>
    </div>
  );
}
