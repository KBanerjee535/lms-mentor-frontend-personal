import queryString from 'query-string';

const userDefaultRoutes = '/user';

export const userRoutes = {
  user: {
    path: userDefaultRoutes,
    course: {
      list: {
        path: `${userDefaultRoutes}/course/list`,
      },
      details: {
        path: `${userDefaultRoutes}/course/details/:courseId`,
        fullPath: (courseId: string) =>
          `${userDefaultRoutes}/course/details/${courseId}`,
      },
    },
    myLearning: {
      wishlist: {
        path: `${userDefaultRoutes}/my-learning/wishlist`,
      },
      courseLibrary: {
        path: `${userDefaultRoutes}/my-learning/course-library`,
      },
      courseDetails: {
        path: `${userDefaultRoutes}/my-learning/course-library/:courseId/details`,
        fullPath: (courseId: string) =>
          `${userDefaultRoutes}/my-learning/course-library/${courseId}/details`,
      },
    },
    profile: {
      path: `${userDefaultRoutes}/profile`,
    },
    purchaseHistory: {
      path: `${userDefaultRoutes}/purchase-history`,
    },
    notification: {
      path: `${userDefaultRoutes}/notification`,
    },
    purchaseDetails: {
      path: 'purchase-booking-details',
      fullPath: (query: { purchase_booking_id: string }) =>
        `/purchase-booking-details?${queryString.stringify(query)}`,
    },
    resetPassword: {
      path: `reset-password`,
      fullPath: '/reset-password'
    },
  },
};
