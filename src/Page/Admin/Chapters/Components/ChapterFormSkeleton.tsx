import { Skeleton } from '@mantine/core';
import { tableStyles } from 'styles/tableStyles';

export default function ChapterFormSkeleton() {
  const { classes } = tableStyles();
  return (
    <div
      className={`max-w-3xl mx-auto p-6 shadow-lg rounded-lg ${classes.container}`}>
      <Skeleton
        height={30}
        width='60%'
        mb='lg'
        radius='sm'
      />
      <Skeleton
        height={50}
        mb='lg'
        radius='sm'
      />
      <Skeleton
        height={100}
        mb='lg'
        radius='sm'
      />
      <Skeleton
        height={50}
        mb='lg'
        radius='sm'
      />
      <Skeleton
        height={50}
        width='30%'
        radius='sm'
      />
    </div>
  );
}
