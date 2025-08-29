import { useState } from 'react';
import { Table, useMantineColorScheme } from '@mantine/core';
import { HiArrowLongLeft } from 'react-icons/hi2';
import { useNavigate } from 'react-router-dom';

import Footer from '../Components/Footer';
import useGetPaymentHistory from './Hooks/useGetPaymentHistory';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import { dateFormatter } from 'Lib/DateFormatter';
import PurchaseHistorySkeleton from './Components/PurchaseHistorySkeleton';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import UserDashboard from '../UserDashboard/UserDashboard';
import { userRoutes } from 'Lib/Routes/UserRoutes';
import { tableStyles } from 'styles/tableStyles';

export default function PurchaseHistory() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const { loadingStateForPaymentHistory, setNoOfPage, purchaseList } =
    useGetPaymentHistory({
      currentPage: currentPage,
    });
  const { classes } = tableStyles();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <div
      className='flex flex-col min-h-screen'
      style={{
        color: isDark ? '' : 'bg-[#fcf3f366]',
      }}>
      <UserDashboard isSearch={false} />
      <div className='flex-grow container mx-auto'>
        <div className='container mx-auto px-5 sm:px-8 md:px-10 mb-10 pt-8'>
          <div className='flex gap-4 items-center pb-4 lg:pb-6  '>
            <button
              onClick={() => {
                navigate(userRoutes.user.course.list.path);
              }}>
              <HiArrowLongLeft className='w-8 h-8' />
            </button>
            <div className=' font-semibold text-2xl '>Purchase History</div>
          </div>

          <div>
            <Table.ScrollContainer
              minWidth={500}
              type='native'
              className='rounded-lg'>
              <Table
                verticalSpacing='sm'
                horizontalSpacing='md'
                className={`rounded-lg overflow-hidden whitespace-nowrap md:whitespace-normal ${classes.container}`}>
                <Table.Thead>
                  <Table.Tr className={classes.tableHeading}>
                    <Table.Th>Course Name</Table.Th>
                    <Table.Th>Course Description</Table.Th>
                    <Table.Th className='pl-10'>Purchase Date</Table.Th>
                    <Table.Th>Amount</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {!loadingStateForPaymentHistory &&
                    purchaseList?.purchaseHistoryList?.purchases?.map((row) => (
                      <Table.Tr
                        key={row.course.id}
                        className={`ease-in-out duration-75 ${classes.rowHover}`}>
                        <Table.Td className='capitalize w-3/12'>
                          {row.course.name}
                        </Table.Td>
                        <Table.Td className='capitalize w-5/12'>
                          {row.course.description}
                        </Table.Td>
                        <Table.Td className='capitalize w-3/12 pl-10'>
                          {dateFormatter({ date: row.createdAt })}
                        </Table.Td>
                        <Table.Td>{row.amount}</Table.Td>
                      </Table.Tr>
                    ))}
                  {loadingStateForPaymentHistory && (
                    <PurchaseHistorySkeleton numberOfRows={5} />
                  )}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>

            {purchaseList?.purchaseHistoryList?.purchases.length === 0 &&
              !loadingStateForPaymentHistory && (
                <div className='flex justify-center items-center min-h-96'>
                  <NoDataFound
                    type='NODATA'
                    content='No Data yet!'
                  />
                </div>
              )}

            <CustomPagination
              loadingState={loadingStateForPaymentHistory}
              setCurrentPage={setCurrentPage}
              currentPage={currentPage}
              setNoOfPage={setNoOfPage}
              listItem={purchaseList?.purchaseHistoryList}
            />
          </div>
        </div>
      </div>
      <Footer className='mt-20' />
    </div>
  );
}
