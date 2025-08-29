import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { menuStyles } from '../../../../styles/menuStyles';

export default function MenuLink({
  text,
  activeMenuPaths,
  link,
}: {
  text: string;
  activeMenuPaths?: string;
  link: string;
}) {
  const [isActive, setIsActive] = useState(false);
  const location = useLocation();
  const { classes, cx } = menuStyles();

  useEffect(() => {
    if (activeMenuPaths && location.pathname) {
      setIsActive(location.pathname.includes(activeMenuPaths));
    }
  }, [location.pathname, activeMenuPaths]);

  return (
    <Link
      className={cx(
        classes.menuLink,
        { [classes.active]: isActive },
        'p-2 flex items-center my-6 transition-colors  duration-200 rounded-lg no-underline bg-transparent'
      )}
      to={link}>
      <span className='mx-4 text-lg font-normal'>{text}</span>
    </Link>
  );
}
