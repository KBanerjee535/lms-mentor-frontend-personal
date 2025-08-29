import { Skeleton } from '@mantine/core';

export default function CourseListSkeleton({ key }: { key: number }) {
  return (
    <div
      key={key}
      className='max-w-sm rounded overflow-hidden shadow-lg px-5'>
      <Skeleton height={200} />
      <div className='p-5'>
        <Skeleton
          height={24}
          width='70%'
          mb={10}
        />
        <Skeleton
          height={16}
          width='90%'
          mb={10}
        />
        <Skeleton
          height={16}
          width='80%'
          mb={10}
        />
        <Skeleton
          height={30}
          width='30%'
        />
        <Skeleton
          height={36}
          width='100%'
          mt={20}
        />
      </div>
    </div>
  );
}
