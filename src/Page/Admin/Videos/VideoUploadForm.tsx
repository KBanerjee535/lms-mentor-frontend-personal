import { HiArrowLongLeft } from 'react-icons/hi2';
import { useNavigate } from 'react-router-dom';

import ButtonComponent from 'Components/Button/ButtonComponent';
import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import TextAreaComponent from 'Components/TextArea/TextAreaComponent';
import TextFieldComponent from 'Components/TextField/TextFieldComponent';
import useVideoUpload from './Hooks/useUploadVideo';
import { formStyles } from 'styles/formStyles';

export default function VideoUploadForm() {
  const navigate = useNavigate();
  const { handleFileChange, handleSubmit, addVideoForm, loadingState } =
    useVideoUpload();

  const { classes } = formStyles();

  return (
    <ContentFrame>
      <button
        className='pt-5 md:pt-12 flex justify-center'
        onClick={() => navigate(-1)}>
        <HiArrowLongLeft className='w-8 h-8' />
      </button>
      <div className='mt-6 xl:mt-20 mb-10'>
        <form
          className='max-w-3xl mx-auto p-6 shadow-lg rounded-lg custom-shadow'
          onSubmit={addVideoForm.onSubmit(handleSubmit)}>
          <h2
            className={`text-2xl md:text-3xl font-semibold ${classes.formHeading} mb-6`}>
            Add Video
          </h2>

          <TextFieldComponent
            validator={addVideoForm.getInputProps('title')}
            size='md'
            label='Title'
            placeholder='Enter title'
          />
          <TextAreaComponent
            validator={addVideoForm.getInputProps('description')}
            size='md'
            label='Description'
            placeholder='Enter description'
          />
          <div className='mb-6'>
            <label className='block font-medium'>
              Upload Video
              <span className='text-red-500 ml-1'>*</span>{' '}
            </label>
            <input
              type='file'
              onChange={handleFileChange}
              accept='video/mp4'
              className=' rounded-md py-2 mt-1 focus:outline-none focus:ring focus:ring-blue-500 focus:border-blue-500'
            />
            <div className='text-gray-500'>
              Allowed file type: <span className='font-medium'>mp4</span>
            </div>
          </div>

          <div className='mt-8 mb-5'>
            <ButtonComponent
              type='submit'
              loading={loadingState}>
              Upload
            </ButtonComponent>
          </div>
        </form>
      </div>
    </ContentFrame>
  );
}
