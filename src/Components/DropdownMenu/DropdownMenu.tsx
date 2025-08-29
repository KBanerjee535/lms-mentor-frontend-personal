import React from 'react';
import { Button, Divider, Menu } from '@mantine/core';

import { DropdownMenuProps } from './dropdownMenu.interface';

export default function DropdownMenu({
  menuItems,
  buttonIcon,
  menuWidth = 200,
}: DropdownMenuProps) {
  return (
    <Menu
      shadow='md'
      width={menuWidth}
      position='bottom-end'>
      <Menu.Target>
        <Button
          size='md'
          variant='transparent'>
          {buttonIcon}
        </Button>
      </Menu.Target>
      <Menu.Dropdown className='py-2'>
        {menuItems.map((item, index) => (
          <React.Fragment key={index}>
            <Menu.Item
              className='py-4'
              onClick={item.action}>
              {item.label}
            </Menu.Item>
            {index < menuItems.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
