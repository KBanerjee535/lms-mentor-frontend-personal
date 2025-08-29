import { useDebouncedState } from '@mantine/hooks';
import { useState } from 'react';
import { Table } from '@mantine/core';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import useGetPurchaseRecords from './Hooks/useGetPurchaseRecords';
import PageTitleComponent from 'Components/PageTitle/PageTitleComponent';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import PurchaseRecordsSkeleton from './Components/PurchaseRecordsSkeleton';

export default function PurchaseRecordsList() {
  const [searchKeyword, setSearchKeyword] = useDebouncedState('', 700);
  const [currentPage, setCurrentPage] = useState(1);

  const { listOfBoughtCourse, loadingStateForBoughtCourseList, setNoOfPage } =
    useGetPurchaseRecords({
      searchValue: searchKeyword,
      currentPage: currentPage,
    });

  return (
    <ContentFrame>
      <PageTitleComponent
        title='Purchase Records'
        additionalButton={false}
        setSearchKeyword={setSearchKeyword}
      />
      <div>
        <Table.ScrollContainer
          minWidth={500}
          type='native'
          className='bg-gray-50 rounded-lg p-4'>
          <Table
            striped
            verticalSpacing='sm'
            horizontalSpacing='md'
            className='rounded-lg overflow-hidden whitespace-nowrap md:whitespace-normal'>
            <Table.Thead>
              <Table.Tr className='bg-blue-500 text-white'>
                <Table.Th>Course Name</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th className='pl-10'>Price</Table.Th>
                <Table.Th className='pl-10'>Total Purchased Users</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {!loadingStateForBoughtCourseList &&
                listOfBoughtCourse?.listBoughtCourses?.boughtCourses.map(
                  (row) => (
                    <Table.Tr
                      key={row.id}
                      className='bg-white ease-in-out duration-75'
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f3f4f6';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#ffffff';
                      }}>
                      <Table.Td className='capitalize w-3/12'>
                        {row.name}
                      </Table.Td>
                      <Table.Td className='capitalize w-6/12'>
                        {row.description}
                      </Table.Td>
                      <Table.Td className='pl-10'>{row.price}</Table.Td>
                      <Table.Td className='pl-10'>
                        {`${row.users?.length || 0} ${
                          row.users?.length === 1 ? 'User' : 'Users'
                        }`}
                      </Table.Td>
                    </Table.Tr>
                  )
                )}
              {loadingStateForBoughtCourseList && (
                <PurchaseRecordsSkeleton numberOfItem={5} />
              )}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {listOfBoughtCourse?.listBoughtCourses.boughtCourses.length === 0 &&
          !loadingStateForBoughtCourseList && (
            <div className='flex justify-center items-center min-h-96'>
              {searchKeyword ? (
                <NoDataFound
                  type='SEARCH'
                  content='No Results'
                />
              ) : (
                <NoDataFound
                  type='NODATA'
                  content='No Data yet!'
                />
              )}
            </div>
          )}
        <CustomPagination
          loadingState={loadingStateForBoughtCourseList}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          setNoOfPage={setNoOfPage}
          listItem={listOfBoughtCourse}
        />
      </div>
    </ContentFrame>
  );
}
