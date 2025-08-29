import { useState } from 'react';
import { Modal, Table } from '@mantine/core';
import { useNavigate, useParams } from 'react-router-dom';
import { useDebouncedState, useDisclosure } from '@mantine/hooks';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import PageTitleComponent from 'Components/PageTitle/PageTitleComponent';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import useGetAllVideoList, {
  convertPlaytime,
} from './Hooks/useGetAllVideoList';
import ButtonComponent from 'Components/Button/ButtonComponent';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import useGetChapterDetails from '../Chapters/Hooks/useGetChapterDetails';
import useGetCourseDetails from '../Course/Hooks/useGetCourseDetails';
import useStreamVideo from './Hooks/useStreamVideo';
import VideoListSkeleton from './Components/VideoListSkeleton';
import AdminVideoPlayer from './AdminVideoPlayer';
import { tableStyles } from 'styles/tableStyles';

export default function AllVideoList() {
  const params = useParams();
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useDebouncedState('', 700);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedVideoId, setSelectedVideoId] = useState('');
  const { classes } = tableStyles();
  const [videoModal, { open: videoModalOpen, close: videoModalClose }] =
    useDisclosure(false);

  const { loadingStateForChapterDetails, chapterDetails } =
    useGetChapterDetails();
  const { course, loadingStateForCourseDetails } = useGetCourseDetails();
  const {
    loadingStateForVideoList,
    listOfVideos,
    loadingStateForVideoListByChapter,
    setNoOfPage,
  } = useGetAllVideoList({ searchValue: searchKeyword });

  const { videoUrl } = useStreamVideo({
    selectedVideoId: selectedVideoId,
    setSelectedVideoId: setSelectedVideoId,
  });

  return (
    <ContentFrame>
      <PageTitleComponent
        isSubheadingLoading={
          loadingStateForChapterDetails || loadingStateForCourseDetails
        }
        courseName={params.chapterId ? `${course?.name}` : ''}
        chapterName={params.chapterId ? `${chapterDetails?.title}` : ''}
        backButton={params.chapterId ? true : false}
        className={`${params.chapterId ? 'pt-4' : ''}`}
        title='List of Videos'
        additionalButton={!params.chapterId}
        buttonText='Add Video'
        isSearch={!params.chapterId}
        setSearchKeyword={setSearchKeyword}
        onClick={() => navigate(adminRoutes.admin.video.create.path)}
      />

      <div className={`${params.chapterId ? 'pt-8' : ''}`}>
        <Table.ScrollContainer
          minWidth={500}
          type='native'
          className='rounded-lg p-4'>
          <Table
            verticalSpacing='sm'
            horizontalSpacing='md'
            className={`rounded-lg overflow-hidden ${classes.container}`}
            aria-label='List of Videos'>
            <Table.Thead>
              <Table.Tr className={classes.tableHeading}>
                <Table.Th>Video Name</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th>Playtime</Table.Th>
                <Table.Th style={{ width: '80px' }}></Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {!(
                loadingStateForVideoList || loadingStateForVideoListByChapter
              ) &&
                listOfVideos?.allVideos?.map((row) => (
                  <Table.Tr
                    key={row.id}
                    className={`ease-in-out duration-75 ${classes.rowHover}`}>
                    <Table.Td className='capitalize w-3/12'>
                      {row.name}
                    </Table.Td>
                    <Table.Td className='capitalize w-6/12'>
                      {row.description}
                    </Table.Td>
                    <Table.Td>
                      {convertPlaytime(String(row?.playtime))}
                    </Table.Td>
                    <Table.Td>
                      <ButtonComponent
                        variant='outline'
                        onClick={() => {
                          videoModalOpen();
                          setSelectedVideoId(String(row.id));
                        }}>
                        Play
                      </ButtonComponent>
                    </Table.Td>
                  </Table.Tr>
                ))}

              {(loadingStateForVideoList ||
                loadingStateForVideoListByChapter) && (
                <VideoListSkeleton numberOfItem={5} />
              )}
            </Table.Tbody>
          </Table>

          <Modal
            size='xl'
            opened={videoModal}
            onClose={() => {
              videoModalClose();
            }}
            closeOnClickOutside={false}
            centered>
            <div className='px-10 pb-10'>
              <AdminVideoPlayer videoUrl={String(videoUrl)} />
            </div>
          </Modal>

          {!params.chapterId &&
            listOfVideos &&
            listOfVideos?.allVideos?.length > 0 && (
              <CustomPagination
                loadingState={loadingStateForVideoList}
                setCurrentPage={setCurrentPage}
                currentPage={currentPage}
                setNoOfPage={setNoOfPage}
                listItem={listOfVideos}
              />
            )}
        </Table.ScrollContainer>

        {listOfVideos?.allVideos?.length === 0 && !loadingStateForVideoList && (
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
      </div>
    </ContentFrame>
  );
}
