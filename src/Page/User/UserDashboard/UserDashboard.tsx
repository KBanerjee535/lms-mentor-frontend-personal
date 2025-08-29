import { Drawer } from '@mantine/core';
import { useDisclosure, useViewportSize } from '@mantine/hooks';

import Header from '../Components/Header';
import HeaderComponent from 'Components/Header/HeaderComponent';

export default function UserDashboard({
  setSearchKeyword,
  isSearch
}: {
  setSearchKeyword?: React.Dispatch<React.SetStateAction<string>>;
  isSearch?: boolean;
}) {
  const [opened, { open, close }] = useDisclosure(false);
  const { width } = useViewportSize();

  return (
    <div className='h-full'>
      {width > 768 && <Header setSearchKeyword={setSearchKeyword} isSearch={isSearch} />}

      <Drawer
        opened={opened}
        onClose={close}>
        <Header setSearchKeyword={setSearchKeyword} isSearch={isSearch} />
      </Drawer>

      <div className='w-full'>
        <HeaderComponent
          handleMobileDrawer={open}
          sidebarOpened={opened}
        />
      </div>
    </div>
  );
}
