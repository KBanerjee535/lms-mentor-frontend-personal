import { Button, Skeleton } from '@mantine/core';
import { HiArrowLongLeft } from 'react-icons/hi2';
import { Link, useNavigate, useParams } from 'react-router-dom';

import SearchField from 'Components/SearchField/SearchField';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
interface PageTitleComponentProps {
  title: string;
  additionalButton?: boolean;
  onClick?: () => void;
  buttonText?: string;
  className?: string;
  isSearch?: boolean;
  courseName?: string;
  chapterName?: string;
  isSubheadingLoading?: boolean;
  backButton?: boolean;
  setSearchKeyword?: React.Dispatch<React.SetStateAction<string>>;
}

export default function PageTitleComponent({
  title,
  additionalButton = false,
  onClick,
  buttonText,
  isSearch = true,
  setSearchKeyword,
  courseName,
  chapterName,
  backButton,
  isSubheadingLoading = false,
}: PageTitleComponentProps) {
  const navigate = useNavigate();
  const params = useParams();

  return (
    <div>
      <div
        className={`flex flex-col xl:flex-row justify-between xl:items-center pt-5 md:pt-11 gap-2`}>
        <div className='flex items-center justify-between w-full'>
          {backButton && (
            <button
              className=' mr-4'
              onClick={() => navigate(-1)}>
              <HiArrowLongLeft className='w-8 h-8' />
            </button>
          )}

          <div className='text-2xl md:text-3xl font-semibold'>{title}</div>
        </div>

        <div className='lg:flex gap-5 items-center'>
          <div className='text-xl font-semibold text-gray-700'>
            {isSubheadingLoading ? (
              <div className='pl-12 xl:pl-0 mt-3'>
                <Skeleton
                  width={200}
                  height={30}
                  className='inline-flex'
                />
              </div>
            ) : (
              <>
                {params.chapterId ? (
                  <div className='flex items-center font-medium pl-12 xl:pl-0 mt-2 xl:mt-0'>
                    <Link to={adminRoutes.admin.course.list.path}>
                      <span className='text-gray-500 hover:text-gray-700 cursor-pointer text-ellipsis'>
                        {courseName}
                      </span>
                    </Link>

                    <span className='text-gray-400 mx-2'>→</span>
                    <Link
                      to={adminRoutes.admin.course.chapter.list.fullPath(
                        String(params.courseId)
                      )}>
                      <span className='text-gray-500 hover:text-gray-700 cursor-pointer mr-5 '>
                        {chapterName}
                      </span>
                    </Link>
                  </div>
                ) : (
                  <>
                    {courseName && (
                      <div className='text-gray-500 font-semibold mx-2 text-ellipsis overflow-hidden pl-10 xl:pl-0 py-2 lg:py-0'>
                        <span className='text-lg font-medium'>
                          Course Name:
                        </span>{' '}
                        {courseName}
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </div>

          {additionalButton && !isSubheadingLoading && (
            <div className={`${courseName && 'pl-12 lg:pl-0'} mt-2 xl:mt-0`}>
              <Button
                className='cursor-pointer'
                variant='filled'
                onClick={onClick}>
                {buttonText}
              </Button>
            </div>
          )}
        </div>
      </div>

      {isSearch && (
        <SearchField
          className='pt-7 lg:pt-8 pb-5 lg:pb-6 w-full lg:w-4/12'
          size='md'
          onChange={(e) => setSearchKeyword && setSearchKeyword(e)}
        />
      )}
    </div>
  );
}
