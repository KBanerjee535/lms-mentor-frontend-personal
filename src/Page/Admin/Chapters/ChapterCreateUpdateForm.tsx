import { useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { MultiSelect } from '@mantine/core';
import { useDebouncedState } from '@mantine/hooks';
import { HiArrowLongLeft } from 'react-icons/hi2';

import ButtonComponent from 'Components/Button/ButtonComponent';
import TextFieldComponent from 'Components/TextField/TextFieldComponent';
import useChapterCreateUpdate from './Hooks/useCreateUpdateChapter';
import TextAreaComponent from 'Components/TextArea/TextAreaComponent';
import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import useGetChapterDetails from './Hooks/useGetChapterDetails';
import ChapterFormSkeleton from './Components/ChapterFormSkeleton';
import useGetAllVideoList from '../Videos/Hooks/useGetAllVideoList';
import { SelectBox } from '../Keywords/keyword.interface';
import { VideoListResponse } from '../Videos/video.interface';
import { formStyles } from 'styles/formStyles';

export default function ChapterCreateUpdateForm() {
  const params = useParams();
  const navigate = useNavigate();
  const [videoSearch, setVideoSearch] = useDebouncedState('', 300);
  const { classes } = formStyles();

  const {
    createChapterLoadingState,
    onSubmit,
    chapterCreateEditForm,
    updateChapterLoadingState,
  } = useChapterCreateUpdate();

  const { listOfVideos, setListOfVideos } = useGetAllVideoList({
    searchValue: videoSearch,
  });
  const { loadingStateForChapterDetails, chapterDetails } =
    useGetChapterDetails();

  useEffect(() => {
    const chapterVideos = chapterDetails?.videos || [];
    const allAvailableVideos = listOfVideos?.allVideos || [];

    // Merge videos from chapter details and the fetched video list, ensuring uniqueness
    const combinedVideos = [...chapterVideos, ...allAvailableVideos];
    const uniqueVideosMap = new Map<string, VideoListResponse>();

    combinedVideos.forEach((video) => {
      if (!uniqueVideosMap.has(String(video.id))) {
        uniqueVideosMap.set(String(video.id), video);
      }
    });

    const uniqueVideos = Array.from(uniqueVideosMap.values());

    setListOfVideos({
      allVideos: uniqueVideos,
      total: uniqueVideos.length,
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterDetails?.videos, listOfVideos?.allVideos, setListOfVideos]);

  useEffect(() => {
    if (params.chapterId) {
      chapterCreateEditForm.setValues({
        title: chapterDetails?.title,
        description: chapterDetails?.description,
        videos:
          chapterDetails?.videos?.map((video) => video.id as string) || [],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.chapterId, chapterDetails]);

  return (
    <ContentFrame>
      <button
        className='pt-6 md:pt-12 flex justify-center'
        onClick={() => navigate(-1)}>
        <HiArrowLongLeft className='w-8 h-8' />
      </button>
      <div className='mt-4 md:mt-10 mb-10'>
        {!loadingStateForChapterDetails && (
          <form
            onSubmit={chapterCreateEditForm.onSubmit(onSubmit)}
            className='max-w-3xl mx-auto p-6 shadow-lg rounded-lg custom-shadow'>
            <h2
              className={`text-2xl md:text-3xl font-semibold ${classes.formHeading} mb-6`}>
              {params.chapterId ? 'Update Chapter' : 'Create a New Chapter'}
            </h2>

            <TextFieldComponent
              validator={chapterCreateEditForm.getInputProps('title')}
              size='md'
              label='Title'
              placeholder='Enter title'
            />
            <TextAreaComponent
              validator={chapterCreateEditForm.getInputProps('description')}
              size='md'
              label='Description'
              placeholder='Enter description'
            />
            {params.chapterId && (
              <MultiSelect
                size='md'
                label='Videos'
                placeholder='Select videos'
                searchable
                {...chapterCreateEditForm.getInputProps('videos')}
                onSearchChange={setVideoSearch}
                data={listOfVideos?.allVideos.map(
                  (video) =>
                    ({
                      value: video.id,
                      label: video.name,
                    } as SelectBox)
                )}
                classNames={{
                  input: 'focus:ring-blue-500 focus:border-blue-500',
                  label: `font-medium ${classes.formTextHeading}`,
                }}
              />
            )}

            <div className='mt-8 mb-5'>
              <ButtonComponent
                loading={createChapterLoadingState || updateChapterLoadingState}
                type='submit'>
                {params.chapterId ? 'Update' : 'Create'}
              </ButtonComponent>
            </div>
          </form>
        )}
        {loadingStateForChapterDetails && <ChapterFormSkeleton />}
      </div>
    </ContentFrame>
  );
}
