import { useNetwork, useViewportSize } from '@mantine/hooks';
import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import { FiWifiOff } from 'react-icons/fi';

export default function NoInternetConnection(props: { children: any }) {
  const networkStatus = useNetwork();

  const { height } = useViewportSize();

  if (networkStatus.online) {
    return props.children;
  } else {
    return (
      <div
        style={{ height: `${height}px` }}
        className='flex flex-col justify-center items-center gap-7'>
        <ContentFrame>
          <div className='flex flex-col items-center justify-center text-center'>
            <div className='p-8 shadow-lg rounded-md max-w-3xl custom-shadow flex flex-col items-center'>
              <FiWifiOff
                size={60}
                className='my-6'
              />
              <h1 className='text-3xl font-semibold mb-4'>You are Offline</h1>
              <p className='mb-6'>
                It seems you have lost your connection. Please check your
                network and try again.
              </p>
            </div>
          </div>
        </ContentFrame>
      </div>
    );
  }
}
