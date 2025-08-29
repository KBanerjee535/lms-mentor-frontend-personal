import { dashboardRoutes } from './DashboardRoutes';
export interface CourseParams {
  courseId: string;
}

export const adminRoutes = {
  admin: {
    course: {
      list: {
        path: `${dashboardRoutes.path}/admin/course/list`,
      },
      create: {
        path: `${dashboardRoutes.path}/admin/course/create`,
      },
      update: {
        path: `${dashboardRoutes.path}/admin/course/update/:courseId`,
        fullPath: (courseId: string) =>
          `${dashboardRoutes.path}/admin/course/update/${courseId}`,
      },
      details: {
        path: `${dashboardRoutes.path}/admin/course/details/:courseId`,
        fullPath: (courseId: string) =>
          `${dashboardRoutes.path}/admin/course/details/${courseId}`,
      },
      chapter: {
        list: {
          path: `${dashboardRoutes.path}/admin/course/chapter/list/:courseId`,
          fullPath: (courseId: string) =>
            `${dashboardRoutes.path}/admin/course/chapter/list/${courseId}`,
        },
        create: {
          path: `${dashboardRoutes.path}/admin/course/chapter/create/:courseId`,
          fullPath: (courseId: string) =>
            `${dashboardRoutes.path}/admin/course/chapter/create/${courseId}`,
        },
        update: {
          path: `${dashboardRoutes.path}/admin/course/chapter/update/:courseId/:chapterId`,
          fullPath: (courseId: string, chapterId: string) =>
            `${dashboardRoutes.path}/admin/course/chapter/update/${courseId}/${chapterId}`,
        },
        videoList: {
          path: `${dashboardRoutes.path}/admin/course/chapter/video-list/:courseId/:chapterId`,
          fullPath: (courseId: string, chapterId: string) =>
            `${dashboardRoutes.path}/admin/course/chapter/video-list/${courseId}/${chapterId}`,
        },
      },
    },
    keyword: {
      list: {
        path: `${dashboardRoutes.path}/admin/keyword/list`,
      },
    },

    video: {
      list: {
        path: `${dashboardRoutes.path}/admin/videos/list`,
      },
      create: {
        path: `${dashboardRoutes.path}/admin/videos/create`,
      },
    },
    profile: {
      path: `${dashboardRoutes.path}/settings/me`,
    },
    resetPassword: {
      path: `${dashboardRoutes.path}/settings/reset-password`,
    },
    purchaseRecords: {
      list: {
        path: `${dashboardRoutes.path}/admin/purchase-records/list`,
      },
    },
  },
};
