import { createStyles } from '@mantine/emotion';

export const dashboardStyles = createStyles((theme, _, u) => ({
  sidebar: {
    backgroundColor: theme.colors.gray[2],
    color: theme.colors.gray[8],

    [u.dark]: {
      backgroundColor: theme.colors.dark[8],
      color: theme.colors.dark[0],
    },
  },
  drawerBody: {
    backgroundColor: theme.colors.gray[0],
    color: theme.colors.gray[9],

    [u.dark]: {
      backgroundColor: theme.colors.dark[9],
      color: theme.colors.dark[0],
    },
  },
}));
