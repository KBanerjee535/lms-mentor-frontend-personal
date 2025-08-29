import { createStyles } from '@mantine/emotion';

export const formStyles = createStyles((theme, _, u) => ({
  form: {
    backgroundColor: theme.white,
    [u.dark]: {
      backgroundColor: theme.colors.dark[8],
    },
  },
  formHeading: {
    color: theme.colors.gray[8],

    [u.dark]: {
      color: theme.colors.dark[0],
    },
  },
  formTextHeading: {
    color: theme.colors.gray[9],

    [u.dark]: {
      color: theme.colors.dark[0],
    },
  },
  inputLabel: {
    backgroundColor: theme.white,
    [u.dark]: {
      backgroundColor: theme.colors.dark[8],
    },
  },
}));
