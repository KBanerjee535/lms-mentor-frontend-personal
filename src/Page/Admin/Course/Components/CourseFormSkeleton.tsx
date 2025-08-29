import { Group, Skeleton } from '@mantine/core';
import { tableStyles } from 'styles/tableStyles';

export default function CourseFormSkeleton() {
  const { classes } = tableStyles();
  return (
    <div
      className={`max-w-3xl mx-auto p-6 shadow-lg rounded-lg ${classes.container}`}>
      <Skeleton
        height={40}
        width='50%'
        mb='6'
      />
      <div className='mb-5'>
        <Skeleton
          height={20}
          width='30%'
          mb='4'
        />
        <Skeleton height={50} />
      </div>
      <div className='mb-5'>
        <Skeleton
          height={20}
          width='30%'
          mb='4'
        />
        <Skeleton height={50} />
      </div>
      <div className='mb-5'>
        <Skeleton
          height={20}
          width='30%'
          mb='4'
        />
        <Skeleton height={100} />
      </div>
      <div className='mb-5'>
        <Skeleton
          height={20}
          width='30%'
          mb='4'
        />
        <Skeleton height={50} />
      </div>
      <div className='mb-5'>
        <Skeleton
          height={20}
          width='30%'
          mb='4'
        />
        <Skeleton height={50} />
      </div>
      <div className='mb-6'>
        <Skeleton
          height={20}
          width='30%'
          mb='4'
        />
        <Skeleton height={50} />
      </div>
      <Group>
        <Skeleton
          height={40}
          width={120}
        />
      </Group>
    </div>
  );
}
