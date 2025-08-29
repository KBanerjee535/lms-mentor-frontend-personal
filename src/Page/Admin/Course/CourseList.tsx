import { useState } from 'react';
import { Switch, Table } from '@mantine/core';
import { useDebouncedState } from '@mantine/hooks';
import { useNavigate } from 'react-router-dom';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import PageTitleComponent from 'Components/PageTitle/PageTitleComponent';
import useGetCourseList from './Hooks/useGetCourseList';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import ThreeDotsIcon from 'Icons/ThreeDots-Icon';
import CourseListSkeleton from './Components/CourseListSkeleton';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import useToggleCourseStatus from './Hooks/useToggleCourseStatus';
import useGetPermissions from 'Lib/Hooks/useGetPermissions';
import DropdownMenu from 'Components/DropdownMenu/DropdownMenu';
import PlaceholderImage from '../../../assets/images/placeholder-image.jpg';
import { tableStyles } from 'styles/tableStyles';

export default function CourseList() {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useDebouncedState('', 700);
  const [currentPage, setCurrentPage] = useState(1);

  const { canEditCourse } = useGetPermissions();

  const {
    loadingStateForCourseList,
    listOfCourse,
    setNoOfPage,
    setListOfCourse,
  } = useGetCourseList({
    searchValue: searchKeyword,
    currentPage: currentPage,
  });

  const { handleToggleCourse } = useToggleCourseStatus();

  const handleToggleSwitch = (isChecked: boolean, courseId: string) => {
    setListOfCourse((prevState) => {
      if (!prevState) return prevState;

      return {
        ...prevState,
        courses: prevState.courses.map((course) =>
          course.id === courseId
            ? { ...course, courseStatus: isChecked }
            : course
        ),
      };
    });
  };

  const { classes } = tableStyles();

  return (
    <ContentFrame>
      <PageTitleComponent
        title='List of Courses'
        additionalButton={canEditCourse ? true : false}
        buttonText='Add Course'
        setSearchKeyword={setSearchKeyword}
        onClick={() => navigate(adminRoutes.admin.course.create.path)}
      />
      <div className={`pb-10 overflow-auto`}>
        <Table
          horizontalSpacing='md'
          verticalSpacing='md'
          className={`${classes.container} w-[700px] md:w-[1000px] lg:w-full`}>
          <Table
            verticalSpacing='sm'
            horizontalSpacing='sm'
            className='rounded-lg overflow-hidden'>
            <Table.Thead className={classes.tableHeader}>
              <Table.Tr className={classes.tableHeading}>
                <Table.Th></Table.Th>
                <Table.Th>Course Name</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th className='pl-10'>Price</Table.Th>
                <Table.Th style={{ width: '80px' }}></Table.Th>
                {canEditCourse && (
                  <Table.Th style={{ width: '80px' }}></Table.Th>
                )}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {!loadingStateForCourseList &&
                listOfCourse?.courses?.map((row) => (
                  <Table.Tr
                    key={row.id}
                    className={`ease-in-out duration-75 ${classes.rowHover}`}>
                    <Table.Td className='capitalize w-1/4 md:w-1/6 xl:w-1/12'>
                      <img
                        src={row.thumbnail?.fileUrl || PlaceholderImage}
                        alt=''
                        className=' w-20 h-20'
                      />
                    </Table.Td>
                    <Table.Td className='capitalize w-2/12'>
                      {row.name}
                    </Table.Td>
                    <Table.Td className='capitalize w-6/12'>
                      {row.description}
                    </Table.Td>
                    <Table.Td className='pl-10'>${row.price}</Table.Td>
                    <Table.Td>
                      <Switch
                        styles={{
                          thumb: {
                            cursor: 'pointer',
                          },
                        }}
                        size='md'
                        checked={row.courseStatus ? row.courseStatus : false}
                        onChange={(v) => {
                          handleToggleSwitch(v.target.checked, row.id);
                          handleToggleCourse(v.target.checked, row.id);
                        }}
                      />
                    </Table.Td>
                    {canEditCourse && (
                      <Table.Td>
                        <DropdownMenu
                          menuItems={[
                            {
                              label: 'View',
                              action: () => {
                                navigate(
                                  adminRoutes.admin.course.details.fullPath(
                                    row.id
                                  )
                                );
                              },
                            },
                            {
                              label: 'Edit',
                              action: () => {
                                navigate(
                                  adminRoutes.admin.course.update.fullPath(
                                    row.id
                                  )
                                );
                              },
                            },
                            {
                              label: 'Chapters',
                              action: () => {
                                navigate(
                                  adminRoutes.admin.course.chapter.list.fullPath(
                                    row.id
                                  )
                                );
                              },
                            },
                          ]}
                          buttonIcon={<ThreeDotsIcon />}
                        />
                      </Table.Td>
                    )}
                  </Table.Tr>
                ))}
              {loadingStateForCourseList && (
                <CourseListSkeleton
                  numberOfItem={5}
                  canEditCourse={canEditCourse}
                />
              )}
            </Table.Tbody>
          </Table>
        </Table>

        {listOfCourse?.courses.length === 0 && !loadingStateForCourseList && (
          <div className='flex justify-center items-center min-h-96'>
            <NoDataFound
              type={searchKeyword ? 'SEARCH' : 'NODATA'}
              content={searchKeyword ? 'No Results' : 'No Data yet!'}
            />
          </div>
        )}

        <CustomPagination
          loadingState={loadingStateForCourseList}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          setNoOfPage={setNoOfPage}
          listItem={listOfCourse}
        />
      </div>
    </ContentFrame>
  );
}
