import { createStyles } from '@mantine/emotion';

export const menuStyles = createStyles((theme, _, u) => ({
  menuLink: {
    color: theme.colors.gray[9],
    borderRadius: theme.radius.md,
    padding: theme.spacing.sm,

    '&:hover': {
      backgroundColor: theme.colors.gray[4],
      color: theme.colors.gray[8],
    },

    [u.dark]: {
      color: theme.colors.dark[0],
      '&:hover': {
        backgroundColor: theme.colors.dark[6],
        color: theme.colors.dark[1],
      },
    },
  },
  active: {
    backgroundColor: theme.colors.gray[5],
    color: theme.colors.gray[9],
    [u.dark]: {
      backgroundColor: theme.colors.dark[5],
      color: theme.colors.dark[0],
    },
  },
}));
