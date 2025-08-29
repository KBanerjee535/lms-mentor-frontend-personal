import { createStyles } from '@mantine/emotion';

export const userCourseListStyles = createStyles((theme, _, u) => ({
  container: {
    backgroundColor: theme.white,
    '&:hover': {
      backgroundColor: theme.colors.gray[0],
    },
    [u.dark]: {
      backgroundColor: theme.colors.dark[6],
      '&:hover': {
        backgroundColor: theme.colors.dark[5],
      },
    },
  },
  tableHeading: {
    backgroundColor: theme.colors.blue[6],
    color: theme.white,
    [u.dark]: {
      backgroundColor: theme.colors.dark[6],
    },
  },
  courseDescription: {
    color: theme.colors.gray[7],
    [u.dark]: {
      color: theme.colors.dark[2],
    },
  },
  courseDetails: {
    color: theme.colors.gray[7],
    [u.dark]: {
      color: theme.colors.dark[1],
    },
  },
  courseTitle: {
    color: theme.colors.gray[6],
    [u.dark]: {
      color: theme.colors.dark[2],
    },
  },
}));
