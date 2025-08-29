import { Skeleton, Table } from '@mantine/core';
import { tableStyles } from 'styles/tableStyles';

export default function UserListSkeleton({
  numberOfItem,
}: {
  numberOfItem: number;
}) {
  const { classes } = tableStyles();
  return (
    <>
      {Array.from({ length: numberOfItem }).map((_, index) => (
        <Table.Tr
          key={index}
          className={`ease-in-out duration-75 ${classes.skeletonBackground}`}>
          <Table.Td className='capitalize w-3/12'>
            <Skeleton
              height={25}
              width='70%'
            />
          </Table.Td>
          <Table.Td className='capitalize w-5/12'>
            <Skeleton
              height={25}
              width='80%'
            />
          </Table.Td>
          <Table.Td>
            <Skeleton
              height={25}
              width='60%'
            />
          </Table.Td>

          <Table.Td></Table.Td>
        </Table.Tr>
      ))}
    </>
  );
}
