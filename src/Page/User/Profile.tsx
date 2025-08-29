import { useEffect, useState } from 'react';
import { useDebouncedState } from '@mantine/hooks';
import { Link } from 'react-router-dom';
import { Skeleton, useMantineColorScheme } from '@mantine/core';

import TextFieldComponent from 'Components/TextField/TextFieldComponent';
import useProfileUpdate from './Hooks/useProfileUpdate';
import useGetKeywordList from 'Page/Admin/Keywords/Hooks/useGetKeywordList';
import { Keyword, SelectBox } from 'Page/Admin/Keywords/keyword.interface';
import ButtonComponent from 'Components/Button/ButtonComponent';
import { useAppSelector } from 'Lib/Store/hooks';
import { userRoutes } from 'Lib/Routes/UserRoutes';
import FloatingLabelMultiSelect from 'Components/SelectBox/FloatingLabelMultiSelect';
import Footer from './Components/Footer';
import UserDashboard from './UserDashboard/UserDashboard';
import { UserRoleType } from 'Page/Auth/Login/login.interface';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import { formStyles } from 'styles/formStyles';

export default function Profile() {
  const user = useAppSelector((state) => state.user.currentUser);
  const [keywordSearch, setKeywordSearch] = useDebouncedState('', 300);
  const [showSkeleton, setShowSkeleton] = useState(true);
  const { onSubmit, updateProfileLoadingState, profileUpdateForm } =
    useProfileUpdate();

  const { keywords, loadingStateForKeywordList, setKeywords } =
    useGetKeywordList({
      searchValue: keywordSearch,
    });

  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  useEffect(() => {
    const userKeywords = user?.account?.user?.keywords || [];

    if (userKeywords.length && keywords?.keyword.length) {
      const combinedKeywords = [...userKeywords, ...keywords.keyword];

      const uniqueKeywordMap = new Map<string, Keyword>();
      combinedKeywords.forEach((kw) => {
        if (!uniqueKeywordMap.has(kw.id as string)) {
          uniqueKeywordMap.set(kw.id as string, kw);
        }
      });

      const uniqueKeywords = Array.from(uniqueKeywordMap.values());

      setKeywords({
        keyword: uniqueKeywords,
        total: uniqueKeywords.length,
      });
    }
  }, [keywords, setKeywords, user?.account?.user?.keywords]);

  useEffect(() => {
    if (user && !loadingStateForKeywordList) {
      const skeletonTimeout = setTimeout(() => {
        setShowSkeleton(false);
      }, 1000);

      return () => clearTimeout(skeletonTimeout);
    }
  }, [user, loadingStateForKeywordList]);

  useEffect(() => {
    if (user?.account.user) {
      profileUpdateForm.setValues({
        email: user?.account.user?.email,
        name: user?.account.user.name || '',
        username: user?.account.user.username || '',
        keywords: user?.account.user.keywords?.map((e) => String(e.id)),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.account.user]);

  const { classes } = formStyles();

  return (
    <div
      style={{
        color: isDark ? '' : 'bg-[#fcf3f366]',
      }}>
      {user?.account.role === UserRoleType.ENDUSER && (
        <UserDashboard isSearch={false} />
      )}

      <section
        className={`${
          user?.account.role !== UserRoleType.ENDUSER &&
          'flex items-center min-h-screen'
        }  bg-opacity-50 px-5 sm:px-8 pt-8 pb-16`}>
        <form
          className='container max-w-2xl mx-auto  md:w-3/4'
          onSubmit={profileUpdateForm.onSubmit(onSubmit)}>
          <div
            className={`space-y-6 rounded-lg custom-shadow-user ${classes.form}`}>
            <h2
              className={`text-2xl lg:text-3xl font-semibold ${classes.formHeading} px-6 pt-6`}>
              Profile
            </h2>
            <div
              className={`items-center w-full px-4 py-4 space-y-4 md:inline-flex md:space-y-0 ${classes.formTextHeading}`}>
              <h2 className='max-w-sm mx-auto md:w-1/3'>Account</h2>
              <div className='max-w-sm mx-auto md:w-2/3'>
                <div className=' relative'>
                  {showSkeleton ? (
                    <Skeleton height={50} />
                  ) : (
                    <TextFieldComponent
                      disable={true}
                      validator={profileUpdateForm.getInputProps('email')}
                      type='text'
                      placeholder='Email'
                    />
                  )}
                </div>
              </div>
            </div>
            <hr />
            <div
              className={`items-center w-full p-4 space-y-4 md:inline-flex md:space-y-0 ${classes.formTextHeading}`}>
              <h2 className='max-w-sm mx-auto md:w-1/3'>Personal info</h2>
              <div className='max-w-sm mx-auto space-y-5 md:w-2/3'>
                <div>
                  <div className=' relative '>
                    {showSkeleton ? (
                      <Skeleton height={50} />
                    ) : (
                      <TextFieldComponent
                        styles={{
                          input: {
                            fontSize: '17px',
                            backgroundColor: 'transparent',
                          },
                        }}
                        isFloatingLabel={true}
                        floatingLabel='Name'
                        placeholder='Enter name'
                        validator={profileUpdateForm.getInputProps('name')}
                      />
                    )}
                  </div>
                </div>
                <div>
                  <div className='relative'>
                    {showSkeleton ? (
                      <Skeleton height={50} />
                    ) : (
                      <TextFieldComponent
                        styles={{
                          input: {
                            fontSize: '17px',
                            backgroundColor: 'transparent',
                          },
                        }}
                        isFloatingLabel={true}
                        floatingLabel='Username'
                        placeholder='Enter username'
                        validator={profileUpdateForm.getInputProps('username')}
                      />
                    )}
                  </div>
                  {user?.account.role === UserRoleType.ENDUSER && (
                    <div className='mt-6'>
                      {showSkeleton ? (
                        <Skeleton height={50} />
                      ) : (
                        <FloatingLabelMultiSelect
                          label='Keywords'
                          validator={profileUpdateForm.getInputProps(
                            'keywords'
                          )}
                          placeholder='Select keywords'
                          styles={{
                            input: {
                              fontSize: '17px',
                              backgroundColor: 'transparent',
                            },
                          }}
                          data={keywords?.keyword.map(
                            (e) =>
                              ({
                                value: e.id,
                                label: e.keyword,
                              } as SelectBox)
                          )}
                          searchable
                          onSearchChange={setKeywordSearch}
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <hr />{' '}
            <div className='flex justify-between items-center pb-4 px-2'>
              <Link
                to={
                  user?.account.role === UserRoleType.ENDUSER
                    ? userRoutes.user.resetPassword.fullPath
                    : adminRoutes.admin.resetPassword.path
                }>
                <div className='pl-4 text-blue-600 cursor-pointer'>
                  Change Password
                </div>
              </Link>{' '}
              <div className='px-4 ml-auto text-gray-500 w-40 sm:w-1/3'>
                <ButtonComponent
                  loading={updateProfileLoadingState}
                  type='submit'
                  className='py-2 px-4  bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 focus:ring-offset-blue-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg '>
                  Save{' '}
                </ButtonComponent>
              </div>
            </div>
          </div>
        </form>
      </section>
      {user?.account.role === UserRoleType.ENDUSER && <Footer />}
    </div>
  );
}
