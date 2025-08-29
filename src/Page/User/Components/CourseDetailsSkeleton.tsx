import { Card, Group, Skeleton, Stack } from '@mantine/core';

export default function CourseDetailsSkeleton() {
  return (
    <div className='container mx-auto md:px-10 mb-10'>
      <Card
        shadow='sm'
        padding='lg'>
        <Group align='center'>
          <Skeleton
            height={36}
            width='40%'
          />
        </Group>

        <Stack mt='lg'>
          <Skeleton
            height={24}
            width='100%'
          />
          <Group>
            <Skeleton
              height={24}
              width='20%'
            />
            <Skeleton
              height={36}
              width={120}
            />
            <Skeleton
              height={36}
              width={48}
            />
          </Group>

          <Skeleton
            height={20}
            width='50%'
            className='pt-5'
          />
        </Stack>

        <div className='mt-5'>
          <Skeleton
            height={28}
            width='30%'
          />
        </div>
        <Stack mt='lg'>
          <Skeleton
            height={24}
            width='100%'
          />
          <Skeleton
            height={24}
            width='100%'
          />
        </Stack>
      </Card>
    </div>
  );
}
