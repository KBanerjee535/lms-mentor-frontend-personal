import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';

import { toggleCourseStatusMutation } from '../graphql/toggleCourseStatus.mutation';

export default function useToggleCourseStatus() {
  const [toggleCourseStatus] = useMutation(toggleCourseStatusMutation);
  
  const handleToggleCourse = (courseStatus: boolean, courseId: string) => {
    toggleCourseStatus({
      variables: {
        toggleCourseInput: {
          courseStatus: courseStatus,
        },
        uniqueIdentifierInput: {
          id: courseId,
        },
      },
      onCompleted: (d) => {
        if (d.toggleCourseStatus === true) {
          toast.success('Course activated successfully');
        } else {
          toast.success('Course inactivated successfully');
        }
      },
      onError: (e) => toast.error(e.message)
    });
  };
  return {
    handleToggleCourse,
  };
}
