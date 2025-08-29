import { useState } from 'react';
import { Group, Text, Card, Stack, Accordion, Modal } from '@mantine/core';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useDisclosure } from '@mantine/hooks';
import { useLocation, useNavigate } from 'react-router-dom';
import { HiArrowLongLeft } from 'react-icons/hi2';

import useGetCourseDetails from 'Page/Admin/Course/Hooks/useGetCourseDetails';
import { convertPlaytime } from 'Page/Admin/Videos/Hooks/useGetAllVideoList';
import Footer from './Components/Footer';
import CourseDetailsSkeleton from './Components/CourseDetailsSkeleton';
import useToggleWishlist from './MyLibrary/Hooks/useToggleWishlist';
import useCoursePurchase from './Hooks/useCoursePurchase';
import ButtonComponent from 'Components/Button/ButtonComponent';
import useStreamVideo from 'Page/Admin/Videos/Hooks/useStreamVideo';
import PlaceholderImage from '../../assets/images/no-image-available.jpg';
import UserDashboard from './UserDashboard/UserDashboard';
import { CustomSlider } from './Lib/courseDetailsLib';
import VideoPlayer from 'Page/Admin/Videos/VideoPlayer';

export default function CourseDetails() {
  const location = useLocation();
  const isCoursePurchased = location.pathname.includes('course-library');
  const [chapterId, setChapterId] = useState('');
  const navigate = useNavigate();
  const [videoCompletionTime, setVideoCompletionTime] = useState<number>();
  const [duration, setDuration] = useState<number>();

  const {
    course,
    loadingStateForCourseDetails,
    setCourse,
    viewCourse,
    setUpdatingVideoCompletion,
    updatingVideoCompletion,
  } = useGetCourseDetails();

  const { handleToggleWishlist } = useToggleWishlist();

  const [selectedRowId, setSelectedRowId] = useState('');
  const { handleCoursePurchase, coursePaymentLoadingState } =
    useCoursePurchase();

  const [videoModal, { open: videoModalOpen, close: videoModalClose }] =
    useDisclosure(false);

  const { videoUrl, setVideoUrl } = useStreamVideo({
    selectedVideoId: selectedRowId,
    setSelectedVideoId: setSelectedRowId,
  });

  return (
    <div className='flex flex-col min-h-screen'>
      <UserDashboard isSearch={false} />
      <div className='flex-grow mt-8 px-5 lg:px-0'>
        {(!loadingStateForCourseDetails || updatingVideoCompletion) && (
          <div className='container mx-auto md:px-10 mb-10'>
            <div className='flex gap-4 items-center mb-4 '>
              <button
                onClick={() => {
                  navigate(-1);
                }}>
                <HiArrowLongLeft className='w-8 h-8' />
              </button>
              <div className=' font-semibold text-2xl '>{course?.name}</div>
            </div>
            <Card
              shadow='sm'
              padding='lg'>
              <div className='sm:flex gap-5'>
                <div className='sm:w-1/3'>
                  <img
                    src={course?.thumbnail?.fileUrl || PlaceholderImage}
                    alt='Course'
                    className='w-full sm:max-h-80 rounded-lg object-cover'
                  />
                </div>
                <div className='w-2/3'>
                  <Text>{course?.description}</Text>
                  <Text className='pt-3'>
                    <strong>Categories:</strong>{' '}
                    {course?.categoryName?.join(', ')}
                  </Text>
                  <Text className='py-3'>
                    <strong>Keywords:</strong> {course?.keywordName?.join(', ')}
                  </Text>

                  <div className='sm:flex items-center gap-5'>
                    <Text size='xl'>${Number(course?.price)}</Text>
                    {isCoursePurchased && (
                      <div className='w-1/2'>
                        <Text size='sm'>
                          {`${Math.round(
                            Number(course?.completionPercent)
                          )}% Completed`}
                        </Text>

                        <CustomSlider
                          aria-label='Custom marks'
                          value={course?.completionPercent || 0}
                          min={0}
                          max={100}
                          disabled
                          size='medium'
                        />
                      </div>
                    )}
                    <div className='flex gap-3 items-center mt-3 sm:mt-0'>
                      {!isCoursePurchased && (
                        <ButtonComponent
                          onClick={handleCoursePurchase}
                          loading={coursePaymentLoadingState}
                          size='md'>
                          Enroll Now
                        </ButtonComponent>
                      )}
                      {!isCoursePurchased && (
                        <ButtonComponent
                          variant='outline'
                          onClick={() => {
                            handleToggleWishlist(String(course?.id));

                            setCourse((prevState) => {
                              if (!prevState) return prevState;

                              return {
                                ...prevState,
                                wishListed: !course?.wishListed,
                              };
                            });
                          }}
                          size='md'>
                          {course?.wishListed ? <FaHeart /> : <FaRegHeart />}
                        </ButtonComponent>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {!!course?.chapters?.length && (
                <Text
                  mt='xl'
                  className='font-semibold text-xl'>
                  Course Content
                </Text>
              )}

              <Accordion
                mt='lg'
                chevronPosition='right'>
                {course?.chapters?.map((chapter) => (
                  <Accordion.Item
                    key={chapter.id}
                    value={chapter.title}>
                    <Accordion.Control>
                      <Text className='font-medium text-lg'>
                        {chapter.title}
                      </Text>
                    </Accordion.Control>
                    <Accordion.Panel>
                      <Stack mt='md'>
                        {chapter.description}
                        {chapter?.videos?.map((video) => (
                          <Card
                            key={video.id}
                            shadow='sm'>
                            <div className='flex justify-between items-center gap-5'>
                              <div>
                                <Group>
                                  <Text>{video.name}</Text>
                                  <Text size='sm'>
                                    {convertPlaytime(String(video.playtime))}
                                  </Text>
                                </Group>
                                <Text
                                  size='sm'
                                  className='w-3/4'>
                                  {video.description}
                                </Text>
                              </div>

                              {isCoursePurchased && (
                                <div className='flex gap-8 items-center'>
                                  <div className='w-48'>
                                    <Text size='sm'>
                                      {`${Math.round(
                                        Number(video.completionPercent)
                                      )}% Completed`}
                                    </Text>

                                    <CustomSlider
                                      aria-label='Custom marks'
                                      value={video.completionPercent || 0}
                                      min={0}
                                      max={100}
                                      disabled
                                      size='medium'
                                    />
                                  </div>

                                  <ButtonComponent
                                    variant='outline'
                                    onClick={() => {
                                      setSelectedRowId(String(video.id));
                                      setChapterId(String(chapter.id));
                                      videoModalOpen();
                                      setVideoCompletionTime(
                                        Number(video.completionPercent)
                                      );
                                      setDuration(Number(video.playtime));
                                    }}>
                                    Play
                                  </ButtonComponent>
                                </div>
                              )}
                            </div>
                          </Card>
                        ))}
                      </Stack>
                    </Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Card>
          </div>
        )}
        {loadingStateForCourseDetails && !updatingVideoCompletion && (
          <CourseDetailsSkeleton />
        )}

        <Modal
          size='xl'
          opened={videoModal}
          onClose={() => {
            setUpdatingVideoCompletion(true);
            viewCourse(); // This will trigger an update but without a loader
            videoModalClose();
            setVideoUrl(null);
            setSelectedRowId('');
          }}
          closeOnClickOutside={false}
          centered>
          <div className='px-10 pb-10'>
            <VideoPlayer
              playTime={duration}
              isModalOpen={videoModal}
              videoCompletionTime={videoCompletionTime}
              videoUrl={String(videoUrl)}
              selectedRowId={selectedRowId}
              chapterId={chapterId}
              isCoursePurchased={isCoursePurchased}
            />
          </div>
        </Modal>
      </div>
      <Footer className='mt-10' />
    </div>
  );
}
