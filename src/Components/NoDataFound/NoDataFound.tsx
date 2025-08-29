import NoDataImage from 'assets/images/no-data.png';
import NoSearchImage from 'assets/images/no-search.png';

interface NoDataFoundProps {
  type: 'SEARCH' | 'NODATA';
  content?: string;
}

export default function NoDataFound({ type, content }: NoDataFoundProps) {
  // Choose the appropriate image based on the type
  const imageSrc = type === 'NODATA' ? NoDataImage : NoSearchImage;
  const altText = type === 'NODATA' ? 'No Data Available' : 'No Results Found';

  return (
    <div className='flex flex-col justify-center items-center w-fit text-primary mx-auto'>
      <img
        src={imageSrc}
        alt={altText}
        className='w-16 md:w-40 h-auto opacity-60'
      />
      {content && (
        <div className='mt-4 md:text-2xl xl:text-3xl text-base font-bold opacity-60 text-center'>
          {content}
        </div>
      )}
    </div>
  );
}
