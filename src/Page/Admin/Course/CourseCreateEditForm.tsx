import { useNavigate, useParams } from 'react-router-dom';
import { MultiSelect, NumberInput, Skeleton, Textarea } from '@mantine/core';
import { useDebouncedState } from '@mantine/hooks';
import { useEffect } from 'react';
import { HiArrowLongLeft } from 'react-icons/hi2';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import useCreateEditCourse from './Hooks/useCreateEditCourse';
import TextFieldComponent from 'Components/TextField/TextFieldComponent';
import useGetKeywordList from '../Keywords/Hooks/useGetKeywordList';
import { SelectBox } from '../Keywords/keyword.interface';
import ButtonComponent from 'Components/Button/ButtonComponent';
import useGetCourseDetails from './Hooks/useGetCourseDetails';
import CourseFormSkeleton from './Components/CourseFormSkeleton';
import useGetCategoryList from 'Page/SuperAdmin/Category/Hooks/useGetCategoryList';
import useFileUpload from './Hooks/useFileUpload';
import NoImage from '../../../assets/images/no-image.jpg';
import { useUniqueKeywordsCategories } from './Hooks/useUniqueKeywordsCategories';
import { formStyles } from 'styles/formStyles';

export default function CourseCreateEditForm() {
  const params = useParams();
  const navigate = useNavigate();
  const [keywordSearch, setKeywordSearch] = useDebouncedState('', 300);
  const [categorySearch, setCategorySearch] = useDebouncedState('', 300);

  const {
    handleFileChange,
    imageUploadData,
    setImageUploadData,
    uploadLoadingState,
    successMessage,
  } = useFileUpload();

  const { keywords, setKeywords } = useGetKeywordList({
    searchValue: keywordSearch,
  });
  const { categories, setCategories } = useGetCategoryList({
    searchValue: categorySearch,
  });

  const {
    createCourseLoadingState,
    updateCourseLoadingState,
    handleSubmit,
    courseForm,
  } = useCreateEditCourse({
    thumbnailId: String(imageUploadData?.id),
  });

  const { course, loadingStateForCourseDetails } = useGetCourseDetails();

  const { uniqueKeywords, uniqueCategories } = useUniqueKeywordsCategories({
    courseKeywords: course?.keyword,
    courseCategories: course?.category,
    fetchedKeywords: keywords?.keyword,
    fetchedCategories: categories?.categories,
  });

  // Update keywords and categories with unique lists
  useEffect(() => {
    setKeywords({ keyword: uniqueKeywords, total: uniqueKeywords.length });
    setCategories({
      categories: uniqueCategories,
      total: uniqueCategories.length,
    });
  }, [uniqueKeywords, uniqueCategories, setKeywords, setCategories]);

  useEffect(() => {
    if (params.courseId) {
      courseForm.setValues({
        name: course?.name,
        description: course?.description,
        difficulty: course?.difficulty,
        price: course?.price,
        categories: course?.categories,
        keywords: course?.keywords,
      });
      setImageUploadData({
        id: course?.thumbnail?.id,
        fileUrl: course?.thumbnail?.fileUrl,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.courseId, course]);

  useEffect(() => {
    if (imageUploadData?.id) {
      courseForm.setValues({
        thumbnail: imageUploadData.id,
      });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageUploadData?.id]);

  const { classes } = formStyles();

  return (
    <ContentFrame>
      <button
        className='pt-6 md:pt-12 flex justify-center'
        onClick={() => navigate(-1)}>
        <HiArrowLongLeft className='w-8 h-8' />
      </button>
      <div className=' mt-6 md:mt-10 mb-10'>
        {!loadingStateForCourseDetails && (
          <form
            onSubmit={courseForm.onSubmit(handleSubmit)}
            className='max-w-3xl mx-auto p-6 shadow-lg rounded-lg custom-shadow'>
            <h2
              className={`text-2xl lg:text-3xl font-semibold ${classes.formHeading} mb-6`}>
              {params.courseId ? 'Update course' : 'Create a New Course'}
            </h2>

            <div className='mb-5'>
              <MultiSelect
                withAsterisk
                size='md'
                label='Categories'
                placeholder='Select categories'
                searchable
                data={categories?.categories.map(
                  (e) =>
                    ({
                      value: e.id,
                      label: e.name,
                    } as SelectBox)
                )}
                {...courseForm.getInputProps('categories')}
                classNames={{
                  input: 'focus:ring-blue-500 focus:border-blue-500',
                  label: `font-medium ${classes.formTextHeading}`,
                }}
                onSearchChange={setCategorySearch}
              />
            </div>

            <div className='mb-5'>
              <TextFieldComponent
                size='md'
                label='Course Name'
                placeholder='Enter course name'
                validator={courseForm.getInputProps('name')}
                classNames={{
                  input: 'focus:ring-blue-500 focus:border-blue-500',
                  label: `font-medium ${classes.formTextHeading}`,
                }}
              />
            </div>

            <div className='mb-5'>
              <Textarea
                withAsterisk
                size='md'
                label='Description'
                placeholder='Enter course description'
                {...courseForm.getInputProps('description')}
                classNames={{
                  input: 'focus:ring-blue-500 focus:border-blue-500',
                  label: `font-medium ${classes.formTextHeading}`,
                }}
                autosize
                minRows={4}
              />
            </div>

            <div className='mb-5'>
              <NumberInput
                withAsterisk
                size='md'
                label='Difficulty'
                placeholder='Select difficulty level (1-10)'
                min={1}
                max={10}
                onKeyDown={(event) => event.preventDefault()}
                {...courseForm.getInputProps('difficulty')}
                classNames={{
                  input: 'focus:ring-blue-500 focus:border-blue-500',
                  label: `font-medium ${classes.formTextHeading}`,
                }}
              />
            </div>

            <div className='mb-5'>
              <MultiSelect
                withAsterisk
                size='md'
                label='Keywords'
                placeholder='Select keywords'
                data={keywords?.keyword.map(
                  (e) =>
                    ({
                      value: e.id,
                      label: e.keyword,
                    } as SelectBox)
                )}
                searchable
                onSearchChange={setKeywordSearch}
                {...courseForm.getInputProps('keywords')}
                classNames={{
                  input: 'focus:ring-blue-500 focus:border-blue-500',
                  label: `font-medium ${classes.formTextHeading}`,
                }}
              />
            </div>

            <div className='mb-5'>
              <NumberInput
                withAsterisk
                size='md'
                label='Price'
                min={1}
                placeholder='Enter course price'
                {...courseForm.getInputProps('price')}
                classNames={{
                  input: 'focus:ring-blue-500 focus:border-blue-500',
                  label: `font-medium ${classes.formTextHeading}`,
                }}
              />
            </div>

            <div className='mb-6'>
              <div
                className={`block font-medium ${classes.formTextHeading} mb-2`}>
                Upload Image <span className='text-red-500 ml-1'>*</span>
              </div>
              <div className='flex gap-3 items-center'>
                {imageUploadData?.fileUrl ? (
                  <div>
                    <img
                      src={imageUploadData.fileUrl}
                      alt='Selected Preview'
                      className='w-16 h-16 object-cover rounded-lg mb-3 sm:mb-0'
                    />
                  </div>
                ) : (
                  <div>
                    {uploadLoadingState ? (
                      <Skeleton
                        className='mb-3 sm:mb-0'
                        height={60}
                        width={70}
                      />
                    ) : (
                      <img
                        src={NoImage}
                        alt='Selected Preview'
                        className='w-16 h-16 object-cover rounded-lg'
                      />
                    )}
                  </div>
                )}

                <label
                  htmlFor='file-upload'
                  className='cursor-pointer inline-flex items-center bg-gray-300 hover:bg-gray-600 text-black hover:text-white py-1 px-4 rounded-md transition duration-200'>
                  Choose a file
                </label>
                <div
                  className={`${
                    (successMessage || courseForm.errors.thumbnail) && 'mt-6'
                  }`}>
                  <input
                    id='file-upload'
                    type='file'
                    onChange={handleFileChange}
                    accept='image/jpeg, image/jpg, image/png'
                    className='hidden'
                  />
                  <div className='text-center sm:text-left'>
                    {imageUploadData?.fileUrl ? (
                      <span>File selected</span>
                    ) : (
                      <span>No file chosen</span>
                    )}
                    <div className=' text-gray-500 text-sm lg:flex sm:justify-end'>
                      Allowed file types:{' '}
                      <div className='font-medium'>JPG, JPEG, PNG</div>
                    </div>
                  </div>
                  <div className='text-sm text-red-500 mt-1 text-center sm:text-left'>
                    {courseForm.errors.thumbnail}
                  </div>
                  {successMessage && (
                    <div className='text-md text-green-500 mt-1 text-center sm:text-left'>
                      {successMessage}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className='flex justify-end'>
              <ButtonComponent
                loading={createCourseLoadingState || updateCourseLoadingState}
                type='submit'
                className='bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md'>
                {`${params.courseId ? 'Update Course' : 'Create Course'}`}
              </ButtonComponent>
            </div>
          </form>
        )}
        {loadingStateForCourseDetails && <CourseFormSkeleton />}
      </div>
    </ContentFrame>
  );
}
