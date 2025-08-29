import { createStyles } from '@mantine/emotion';

export const footerStyles = createStyles((theme, _, u) => ({
  footer: {
    backgroundColor: '#1e293b',
    color: theme.colors.gray[0],

    [u.dark]: {
      backgroundColor: theme.colors.dark[6],
      color: theme.colors.dark[0],
    },
  },
}));
