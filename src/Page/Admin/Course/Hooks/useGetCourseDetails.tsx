import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useLazyQuery } from '@apollo/client';

import { getCourseDetailsQuery } from '../graphql/getCourseDetails.query';
import { Course } from '../course.interface';
import { Category } from 'Page/SuperAdmin/Category/category.interface';
import { Keyword } from 'Page/Admin/Keywords/keyword.interface';

export default function useGetCourseDetails() {
  const params = useParams();
  const [course, setCourse] = useState<Course>();
  const [updatingVideoCompletion, setUpdatingVideoCompletion] = useState(false);

  const [viewCourse, { loading: loadingStateForCourseDetails }] = useLazyQuery(
    getCourseDetailsQuery,
    {
      variables: {
        viewCourseInput: {
          id: String(params.courseId),
        },
      },
      onCompleted: (d) => {
        const keywords = d.viewCourse.keywords.map((e) => ({
          id: e.id,
          keyword: e.keyword,
        }));
        setCourse({
          id: d.viewCourse.id,
          name: d.viewCourse.name,
          price: d.viewCourse.price,
          description: d.viewCourse.description,
          difficulty: d.viewCourse.difficulty,
          category: d.viewCourse.categories.map((e) => ({
            id: e.id,
            name: e.name,
          })),
          categories: d.viewCourse.categories.map((e) => e.id),
          categoryName: d.viewCourse.categories.map((e: Category) => e.name),
          keywords: d.viewCourse.keywords.map((e) => e.id),
          keyword: keywords,
          keywordName: d.viewCourse.keywords.map((e: Keyword) => e.keyword),
          chapters: d.viewCourse.chapters,
          courseStatus: d.viewCourse.courseStatus
            ? d.viewCourse.courseStatus
            : false,
          createdAt: d.viewCourse.createdAt,
          updatedAt: d.viewCourse.updatedAt,
          wishListed: d.viewCourse.wishListed,
          completionPercent: d.viewCourse.completionPercent,
          thumbnail: {
            id: d.viewCourse.thumbnail?.id,
            fileUrl: d.viewCourse.thumbnail?.fileUrl,
          },
        });

        // Reset the updating flag
        setUpdatingVideoCompletion(false);
      },
      onError: (e) => {
        toast.error(e.message);
        setUpdatingVideoCompletion(false);
      },
    }
  );

  useEffect(() => {
    if (params.courseId) {
      viewCourse();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.courseId]);

  return {
    loadingStateForCourseDetails,
    course,
    setCourse,
    viewCourse,
    setUpdatingVideoCompletion,
    updatingVideoCompletion,
  };
}
