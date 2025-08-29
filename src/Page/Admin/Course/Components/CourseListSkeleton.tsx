import { Skeleton, Table } from '@mantine/core';
import { tableStyles } from 'styles/tableStyles';

export default function CourseListSkeleton({
  numberOfItem,
  canEditCourse,
}: {
  numberOfItem: number;
  canEditCourse?: boolean;
}) {
  const { classes } = tableStyles();
  return (
    <>
      {Array.from({ length: numberOfItem }).map((_, index) => (
        <Table.Tr
          key={index}
          className={classes.skeletonBackground}>
          <Table.Td className='w-1/4 md:w-1/6 xl:w-1/12'>
            <Skeleton
              height={80}
              width={80}
              className='rounded-lg'
            />
          </Table.Td>

          <Table.Td className='w-2/12'>
            <Skeleton
              height={20}
              width='70%'
            />
          </Table.Td>

          <Table.Td className='w-6/12'>
            <Skeleton
              height={20}
              width='100%'
              mb={8}
            />
          </Table.Td>

          <Table.Td className='pl-10'>
            <Skeleton
              height={20}
              width='50px'
            />
          </Table.Td>

          <Table.Td>
            <Skeleton
              height={24}
              width='40px'
              radius='xl'
            />
          </Table.Td>

          {canEditCourse && <Table.Td></Table.Td>}
        </Table.Tr>
      ))}
    </>
  );
}
