/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: any; output: any; }
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: { input: any; output: any; }
  /** The `Upload` scalar type represents a file upload. */
  Upload: { input: any; output: any; }
};

export type AccountTypeResponse = {
  __typename?: 'AccountTypeResponse';
  role: Scalars['String']['output'];
  user: User;
};

export type BoughtCourseListResponse = {
  __typename?: 'BoughtCourseListResponse';
  categories: Array<Category>;
  chapters?: Maybe<Array<Chapter>>;
  completionPercent?: Maybe<Scalars['Float']['output']>;
  courseStatus?: Maybe<Scalars['Boolean']['output']>;
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  difficulty: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  keywords: Array<Keyword>;
  name: Scalars['String']['output'];
  price: Scalars['Float']['output'];
  thumbnail?: Maybe<File>;
  updatedAt: Scalars['DateTime']['output'];
  users?: Maybe<Array<BoughtUsers>>;
  wishListed: Scalars['Boolean']['output'];
};

export type Category = {
  __typename?: 'Category';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
};

export type Chapter = {
  __typename?: 'Chapter';
  description: Scalars['String']['output'];
  id: Scalars['String']['output'];
  title: Scalars['String']['output'];
  videos?: Maybe<Array<Video>>;
};

export type Course = {
  __typename?: 'Course';
  description?: Maybe<Scalars['String']['output']>;
  difficulty?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  price?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['Boolean']['output']>;
  thumbnail?: Maybe<File>;
};

export type CourseListResponse = {
  __typename?: 'CourseListResponse';
  categories: Array<Category>;
  chapters?: Maybe<Array<Chapter>>;
  completionPercent?: Maybe<Scalars['Float']['output']>;
  courseStatus?: Maybe<Scalars['Boolean']['output']>;
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  difficulty: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  keywords: Array<Keyword>;
  name: Scalars['String']['output'];
  price: Scalars['Float']['output'];
  thumbnail?: Maybe<File>;
  updatedAt: Scalars['DateTime']['output'];
  wishListed: Scalars['Boolean']['output'];
};

export type CourseResponse = {
  __typename?: 'CourseResponse';
  id: Scalars['String']['output'];
};

export type CreateChapterInput = {
  courseId: Scalars['String']['input'];
  description: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type CreateCourseInput = {
  categories: Array<Scalars['String']['input']>;
  description: Scalars['String']['input'];
  difficulty: Scalars['Int']['input'];
  keywords: Array<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  price: Scalars['Float']['input'];
  thumbnail?: InputMaybe<Scalars['ID']['input']>;
};

export type CreateKeywordInput = {
  keyword: Scalars['String']['input'];
};

export type CreateUserInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type File = {
  __typename?: 'File';
  createdAt?: Maybe<Scalars['String']['output']>;
  file?: Maybe<Scalars['String']['output']>;
  fileUrl?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type FilterCourseInputs = {
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  fromDate?: InputMaybe<Scalars['DateTime']['input']>;
  keywords?: InputMaybe<Array<Scalars['String']['input']>>;
  toDate?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ForgotPasswordConfirmationInput = {
  confirmationToken: Scalars['String']['input'];
  newPassword: Scalars['String']['input'];
};

export type ForgotPasswordInput = {
  email: Scalars['String']['input'];
};

export type ForgotPasswordResponse = {
  __typename?: 'ForgotPasswordResponse';
  token: Scalars['String']['output'];
};

export type GetUploadedFile = {
  id: Scalars['String']['input'];
};

export type Keyword = {
  __typename?: 'Keyword';
  id: Scalars['String']['output'];
  keyword: Scalars['String']['output'];
};

export type KeywordResponse = {
  __typename?: 'KeywordResponse';
  id: Scalars['String']['output'];
};

export type ListChaptersInput = {
  courseId: Scalars['String']['input'];
};

export type LoginResponse = {
  __typename?: 'LoginResponse';
  access_token: Scalars['String']['output'];
  refresh_token: Scalars['String']['output'];
  user: User;
};

export type LoginUserInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createCategory: Category;
  createChapter: Scalars['Boolean']['output'];
  createCourse: CourseResponse;
  createKeyword: KeywordResponse;
  deactivateUser: SuccessResponse;
  deleteCategory: Category;
  deleteChapter: Scalars['Boolean']['output'];
  deleteCourse: Scalars['Boolean']['output'];
  deleteFile: Scalars['String']['output'];
  deleteKeyword: Scalars['Boolean']['output'];
  forgotPassword: ForgotPasswordResponse;
  inviteAdmin: SuccessResponse;
  login: LoginResponse;
  refreshToAccessToken: SignupResponse;
  resetPassword: Scalars['Boolean']['output'];
  setPassword: LoginResponse;
  signup: User;
  stripePayment: StripeResponse;
  toggleCourseStatus: Scalars['Boolean']['output'];
  toggleNotifications: Scalars['String']['output'];
  toggleWishlist: Scalars['Boolean']['output'];
  tokenConfirmation: LoginResponse;
  updateCategory: Category;
  updateChapter: Chapter;
  updateCourse: Course;
  updateKeyword: Scalars['Boolean']['output'];
  updateWatchHistory: Scalars['Boolean']['output'];
  updateprofile: Scalars['Boolean']['output'];
  uploadFiles: UploadFileResponse;
  validateForgotPassword: ValidateForgotPasswordResponse;
};


export type MutationCreateCategoryArgs = {
  name: Scalars['String']['input'];
};


export type MutationCreateChapterArgs = {
  createChapterInput: CreateChapterInput;
};


export type MutationCreateCourseArgs = {
  createCourseInput: CreateCourseInput;
};


export type MutationCreateKeywordArgs = {
  createKeywordInput: CreateKeywordInput;
};


export type MutationDeactivateUserArgs = {
  deactivateUserInput: Array<Scalars['ID']['input']>;
};


export type MutationDeleteCategoryArgs = {
  uniqueIdentifierInput: UniqueIdentifierInput;
};


export type MutationDeleteChapterArgs = {
  deleteChapterInput: UniqueIdentifierInput;
};


export type MutationDeleteCourseArgs = {
  deleteCourseInput: UniqueIdentifierInput;
};


export type MutationDeleteFileArgs = {
  deleteUploadedFile: GetUploadedFile;
};


export type MutationDeleteKeywordArgs = {
  keywordIdentifierInput: UniqueIdentifierInput;
};


export type MutationForgotPasswordArgs = {
  forgotPasswordInput: ForgotPasswordInput;
};


export type MutationInviteAdminArgs = {
  inviteAdminInput: Array<Scalars['String']['input']>;
};


export type MutationLoginArgs = {
  loginUserInput: LoginUserInput;
};


export type MutationRefreshToAccessTokenArgs = {
  refreshToAccessTokenInput: RefreshToAccessTokenInput;
};


export type MutationResetPasswordArgs = {
  resetPasswordInput: ResetPasswordInput;
};


export type MutationSetPasswordArgs = {
  setPassword: SetPasswordInput;
};


export type MutationSignupArgs = {
  signupUserInput: CreateUserInput;
};


export type MutationStripePaymentArgs = {
  stripeInputArgs: StripeInputArgs;
};


export type MutationToggleCourseStatusArgs = {
  toggleCourseInput: ToggleCourseInput;
  uniqueIdentifierInput: UniqueIdentifierInput;
};


export type MutationToggleNotificationsArgs = {
  notificationId: Scalars['String']['input'];
};


export type MutationToggleWishlistArgs = {
  toggleWishlistInput: ToggleWishlistInput;
};


export type MutationTokenConfirmationArgs = {
  tokenConfirmationInput: TokenConfirmationInput;
};


export type MutationUpdateCategoryArgs = {
  data: UpdateCategoryInput;
  uniqueIdentifierInput: UniqueIdentifierInput;
};


export type MutationUpdateChapterArgs = {
  data: UpdateChapterInput;
  uniqueIdentifierInput: UniqueIdentifierInput;
};


export type MutationUpdateCourseArgs = {
  updateCourseInput: UpdateCourseInput;
};


export type MutationUpdateKeywordArgs = {
  data: UpdateKeywordInput;
  keywordIdentifierInput: UniqueIdentifierInput;
};


export type MutationUpdateWatchHistoryArgs = {
  updateWatchHistoryInput: UpdateWatchHistoryInput;
};


export type MutationUpdateprofileArgs = {
  updateProfileInput: UpdateProfileInput;
};


export type MutationUploadFilesArgs = {
  uploadFileInput: UploadFileInput;
};


export type MutationValidateForgotPasswordArgs = {
  forgotPasswordInput: ForgotPasswordConfirmationInput;
};

export type Notifications = {
  __typename?: 'Notifications';
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  read?: Maybe<Scalars['Boolean']['output']>;
};

export type PaginatedBoughtCourse = {
  __typename?: 'PaginatedBoughtCourse';
  boughtCourses: Array<BoughtCourseListResponse>;
  total: Scalars['Int']['output'];
};

export type PaginatedCategory = {
  __typename?: 'PaginatedCategory';
  categories: Array<Category>;
  total: Scalars['Int']['output'];
};

export type PaginatedChapter = {
  __typename?: 'PaginatedChapter';
  chapters: Array<Chapter>;
  total: Scalars['Int']['output'];
};

export type PaginatedCourse = {
  __typename?: 'PaginatedCourse';
  courses: Array<CourseListResponse>;
  total: Scalars['Int']['output'];
};

export type PaginatedFile = {
  __typename?: 'PaginatedFile';
  files: Array<File>;
  total: Scalars['Int']['output'];
};

export type PaginatedKeyword = {
  __typename?: 'PaginatedKeyword';
  keywords: Array<Keyword>;
  total: Scalars['Int']['output'];
};

export type PaginatedNotifications = {
  __typename?: 'PaginatedNotifications';
  notifications: Array<Notifications>;
  total: Scalars['Int']['output'];
};

export type PaginatedPurchase = {
  __typename?: 'PaginatedPurchase';
  purchases: Array<Purchase>;
  total: Scalars['Int']['output'];
};

export type PaginatedUser = {
  __typename?: 'PaginatedUser';
  total: Scalars['Int']['output'];
  users: Array<User>;
};

export type PaginatedVideo = {
  __typename?: 'PaginatedVideo';
  total: Scalars['Int']['output'];
  video: Array<Video>;
};

export type PaginationArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type Purchase = {
  __typename?: 'Purchase';
  amount: Scalars['Int']['output'];
  course: Course;
  createdAt: Scalars['DateTime']['output'];
  user: User;
};

export type Query = {
  __typename?: 'Query';
  File: File;
  account: AccountTypeResponse;
  allVideos: PaginatedVideo;
  getpermissions: Scalars['JSON']['output'];
  listBoughtCourses: PaginatedBoughtCourse;
  listCategories: PaginatedCategory;
  listChapters: PaginatedChapter;
  listCourses: PaginatedCourse;
  listCoursesLibrary: PaginatedCourse;
  listFiles: PaginatedFile;
  listKeywords: PaginatedKeyword;
  listNotifications: PaginatedNotifications;
  listVideos: Array<Video>;
  purchaseHistoryList: PaginatedPurchase;
  user: User;
  users?: Maybe<PaginatedUser>;
  viewCategory: Category;
  viewChapter: Chapter;
  viewCourse: CourseListResponse;
  viewKeyword: Keyword;
  wishList: PaginatedCourse;
};


export type QueryFileArgs = {
  getUploadedFile: GetUploadedFile;
};


export type QueryAllVideosArgs = {
  searchPaginationInput: SearchPaginationArgs;
};


export type QueryListBoughtCoursesArgs = {
  filterArgs?: InputMaybe<FilterCourseInputs>;
  searchPaginationInputs: SearchPaginationArgs;
  sortOrderInputs?: InputMaybe<SortByFilters>;
};


export type QueryListCategoriesArgs = {
  searchPaginationInputs: SearchPaginationArgs;
};


export type QueryListChaptersArgs = {
  listChaptersInput: ListChaptersInput;
  searchPaginationArgs: SearchPaginationArgs;
};


export type QueryListCoursesArgs = {
  filterArgs?: InputMaybe<FilterCourseInputs>;
  searchPaginationInputs: SearchPaginationArgs;
  sortOrderInputs?: InputMaybe<SortByFilters>;
};


export type QueryListCoursesLibraryArgs = {
  filterArgs?: InputMaybe<FilterCourseInputs>;
  searchPaginationInputs: SearchPaginationArgs;
  sortOrderInputs?: InputMaybe<SortByFilters>;
};


export type QueryListFilesArgs = {
  paginationArgs?: InputMaybe<PaginationArgs>;
};


export type QueryListKeywordsArgs = {
  searchPaginationInputs: SearchPaginationArgs;
};


export type QueryListNotificationsArgs = {
  paginationArgs?: InputMaybe<PaginationArgs>;
};


export type QueryListVideosArgs = {
  viewChaptersInput: ViewChapterInput;
};


export type QueryPurchaseHistoryListArgs = {
  paginationArgs?: InputMaybe<PaginationArgs>;
};


export type QueryUserArgs = {
  email: Scalars['String']['input'];
};


export type QueryUsersArgs = {
  searchPaginateInput: SearchPaginationArgs;
};


export type QueryViewCategoryArgs = {
  uniqueIdentifierInput: UniqueIdentifierInput;
};


export type QueryViewChapterArgs = {
  viewChapterInput: UniqueIdentifierInput;
};


export type QueryViewCourseArgs = {
  viewCourseInput: UniqueIdentifierInput;
};


export type QueryViewKeywordArgs = {
  keywordIdentifierInput: UniqueIdentifierInput;
};


export type QueryWishListArgs = {
  searchPaginationInputs: SearchPaginationArgs;
};

export type RefreshToAccessTokenInput = {
  refreshToken: Scalars['String']['input'];
};

export type ResetPasswordInput = {
  newPassword: Scalars['String']['input'];
  oldPassword: Scalars['String']['input'];
};

export type RoleResponse = {
  __typename?: 'RoleResponse';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type SearchPaginationArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  skip: Scalars['Int']['input'];
};

export type SetPasswordInput = {
  confirmPassword: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type SignupResponse = {
  __typename?: 'SignupResponse';
  access_token: Scalars['String']['output'];
  refresh_token: Scalars['String']['output'];
};

export type SortByFilters = {
  createdAt?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export enum SortOrder {
  Asc = 'ASC',
  Desc = 'DESC'
}

export type StripeInputArgs = {
  courseId: Scalars['String']['input'];
};

export type StripeResponse = {
  __typename?: 'StripeResponse';
  checkoutUrl: Scalars['String']['output'];
};

export type SuccessResponse = {
  __typename?: 'SuccessResponse';
  success: Scalars['String']['output'];
};

export type ToggleCourseInput = {
  courseStatus: Scalars['Boolean']['input'];
};

export type ToggleWishlistInput = {
  courseId: Scalars['String']['input'];
};

export type TokenConfirmationInput = {
  token: Scalars['String']['input'];
};

export type UniqueIdentifierInput = {
  id: Scalars['ID']['input'];
};

export type UpdateCategoryInput = {
  name?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateChapterInput = {
  description: Scalars['String']['input'];
  title: Scalars['String']['input'];
  videos: Array<Scalars['String']['input']>;
};

export type UpdateCourseInput = {
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  description?: InputMaybe<Scalars['String']['input']>;
  difficulty?: InputMaybe<Scalars['Int']['input']>;
  id: Scalars['String']['input'];
  keywords?: InputMaybe<Array<Scalars['String']['input']>>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  thumbnail?: InputMaybe<Scalars['ID']['input']>;
};

export type UpdateKeywordInput = {
  keyword: Scalars['String']['input'];
};

export type UpdateProfileInput = {
  keywords?: InputMaybe<Array<Scalars['String']['input']>>;
  name: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type UpdateWatchHistoryInput = {
  chapterId: Scalars['ID']['input'];
  courseId: Scalars['ID']['input'];
  endedOn: Scalars['DateTime']['input'];
  playedTill: Scalars['Float']['input'];
  startedOn?: InputMaybe<Scalars['DateTime']['input']>;
  videoId: Scalars['ID']['input'];
};

export type UploadFileInput = {
  file: Scalars['Upload']['input'];
};

export type UploadFileResponse = {
  __typename?: 'UploadFileResponse';
  id: Scalars['String']['output'];
};

export type User = {
  __typename?: 'User';
  createdAt: Scalars['DateTime']['output'];
  deactivated: Scalars['Boolean']['output'];
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  keywords?: Maybe<Array<Keyword>>;
  name?: Maybe<Scalars['String']['output']>;
  role?: Maybe<RoleResponse>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type ValidateForgotPasswordResponse = {
  __typename?: 'ValidateForgotPasswordResponse';
  message: Scalars['String']['output'];
};

export type Video = {
  __typename?: 'Video';
  completionPercent?: Maybe<Scalars['Float']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  filename?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  playtime?: Maybe<Scalars['String']['output']>;
  thumbnail?: Maybe<Scalars['String']['output']>;
};

export type ViewChapterInput = {
  chapterId: Scalars['String']['input'];
};

export type BoughtUsers = {
  __typename?: 'boughtUsers';
  email?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
};

export type GetPermissionQueryVariables = Exact<{ [key: string]: never; }>;


export type GetPermissionQuery = { __typename?: 'Query', getpermissions: any };

export type CreateChapterMutationVariables = Exact<{
  createChapterInput: CreateChapterInput;
}>;


export type CreateChapterMutation = { __typename?: 'Mutation', createChapter: boolean };

export type DeleteChapterMutationVariables = Exact<{
  deleteChapterInput: UniqueIdentifierInput;
}>;


export type DeleteChapterMutation = { __typename?: 'Mutation', deleteChapter: boolean };

export type ViewChapterQueryVariables = Exact<{
  viewChapterInput: UniqueIdentifierInput;
}>;


export type ViewChapterQuery = { __typename?: 'Query', viewChapter: { __typename?: 'Chapter', description: string, id: string, title: string, videos?: Array<{ __typename?: 'Video', description?: string | null, filename?: string | null, id?: string | null, name?: string | null, playtime?: string | null }> | null } };

export type ListChaptersQueryVariables = Exact<{
  listChaptersInput: ListChaptersInput;
  searchPaginationArgs: SearchPaginationArgs;
}>;


export type ListChaptersQuery = { __typename?: 'Query', listChapters: { __typename?: 'PaginatedChapter', total: number, chapters: Array<{ __typename?: 'Chapter', description: string, id: string, title: string }> } };

export type ViewCourseNameQueryVariables = Exact<{
  viewCourseInput: UniqueIdentifierInput;
}>;


export type ViewCourseNameQuery = { __typename?: 'Query', viewCourse: { __typename?: 'CourseListResponse', name: string } };

export type ListVideosQueryVariables = Exact<{
  viewChaptersInput: ViewChapterInput;
}>;


export type ListVideosQuery = { __typename?: 'Query', listVideos: Array<{ __typename?: 'Video', id?: string | null, filename?: string | null, description?: string | null, name?: string | null, playtime?: string | null }> };

export type UpdateChapterMutationVariables = Exact<{
  data: UpdateChapterInput;
  uniqueIdentifierInput: UniqueIdentifierInput;
}>;


export type UpdateChapterMutation = { __typename?: 'Mutation', updateChapter: { __typename?: 'Chapter', id: string, description: string, title: string } };

export type CreateCourseMutationVariables = Exact<{
  createCourseInput: CreateCourseInput;
}>;


export type CreateCourseMutation = { __typename?: 'Mutation', createCourse: { __typename?: 'CourseResponse', id: string } };

export type ViewCourseQueryVariables = Exact<{
  viewCourseInput: UniqueIdentifierInput;
}>;


export type ViewCourseQuery = { __typename?: 'Query', viewCourse: { __typename?: 'CourseListResponse', description: string, difficulty: number, id: string, name: string, price: number, courseStatus?: boolean | null, createdAt: any, updatedAt: any, wishListed: boolean, completionPercent?: number | null, categories: Array<{ __typename?: 'Category', id: string, name: string, slug: string }>, keywords: Array<{ __typename?: 'Keyword', id: string, keyword: string }>, chapters?: Array<{ __typename?: 'Chapter', description: string, id: string, title: string, videos?: Array<{ __typename?: 'Video', description?: string | null, filename?: string | null, id?: string | null, name?: string | null, playtime?: string | null, completionPercent?: number | null, thumbnail?: string | null }> | null }> | null, thumbnail?: { __typename?: 'File', id?: string | null, fileUrl?: string | null } | null } };

export type CoursesQueryVariables = Exact<{
  searchPaginationInputs: SearchPaginationArgs;
  filterArgs?: InputMaybe<FilterCourseInputs>;
  sortOrderInputs?: InputMaybe<SortByFilters>;
}>;


export type CoursesQuery = { __typename?: 'Query', listCourses: { __typename?: 'PaginatedCourse', total: number, courses: Array<{ __typename?: 'CourseListResponse', id: string, difficulty: number, description: string, createdAt: any, name: string, price: number, courseStatus?: boolean | null, wishListed: boolean, categories: Array<{ __typename?: 'Category', name: string }>, thumbnail?: { __typename?: 'File', id?: string | null, fileUrl?: string | null } | null }> } };

export type ToggleCourseStatusMutationVariables = Exact<{
  toggleCourseInput: ToggleCourseInput;
  uniqueIdentifierInput: UniqueIdentifierInput;
}>;


export type ToggleCourseStatusMutation = { __typename?: 'Mutation', toggleCourseStatus: boolean };

export type UpdateCourseMutationVariables = Exact<{
  updateCourseInput: UpdateCourseInput;
}>;


export type UpdateCourseMutation = { __typename?: 'Mutation', updateCourse: { __typename?: 'Course', id: string } };

export type CreateKeywordMutationVariables = Exact<{
  createKeywordInput: CreateKeywordInput;
}>;


export type CreateKeywordMutation = { __typename?: 'Mutation', createKeyword: { __typename?: 'KeywordResponse', id: string } };

export type DeleteKeywordMutationVariables = Exact<{
  keywordIdentifierInput: UniqueIdentifierInput;
}>;


export type DeleteKeywordMutation = { __typename?: 'Mutation', deleteKeyword: boolean };

export type ViewKeywordQueryVariables = Exact<{
  keywordIdentifierInput: UniqueIdentifierInput;
}>;


export type ViewKeywordQuery = { __typename?: 'Query', viewKeyword: { __typename?: 'Keyword', id: string, keyword: string } };

export type ListKeywordsQueryVariables = Exact<{
  searchPaginationInputs: SearchPaginationArgs;
}>;


export type ListKeywordsQuery = { __typename?: 'Query', listKeywords: { __typename?: 'PaginatedKeyword', total: number, keywords: Array<{ __typename?: 'Keyword', id: string, keyword: string }> } };

export type UpdateKeywordMutationVariables = Exact<{
  data: UpdateKeywordInput;
  keywordIdentifierInput: UniqueIdentifierInput;
}>;


export type UpdateKeywordMutation = { __typename?: 'Mutation', updateKeyword: boolean };

export type ListBoughtCoursesQueryVariables = Exact<{
  searchPaginationInputs: SearchPaginationArgs;
  filterArgs?: InputMaybe<FilterCourseInputs>;
}>;


export type ListBoughtCoursesQuery = { __typename?: 'Query', listBoughtCourses: { __typename?: 'PaginatedBoughtCourse', total: number, boughtCourses: Array<{ __typename?: 'BoughtCourseListResponse', description: string, id: string, name: string, price: number, users?: Array<{ __typename?: 'boughtUsers', email?: string | null, id?: string | null }> | null }> } };

export type ResetPasswordMutationVariables = Exact<{
  resetPasswordInput: ResetPasswordInput;
}>;


export type ResetPasswordMutation = { __typename?: 'Mutation', resetPassword: boolean };

export type AllVideosQueryVariables = Exact<{
  searchPaginationInput: SearchPaginationArgs;
}>;


export type AllVideosQuery = { __typename?: 'Query', allVideos: { __typename?: 'PaginatedVideo', total: number, video: Array<{ __typename?: 'Video', description?: string | null, filename?: string | null, id?: string | null, name?: string | null, playtime?: string | null }> } };

export type ForgotPasswordMutationVariables = Exact<{
  forgotPasswordInput: ForgotPasswordInput;
}>;


export type ForgotPasswordMutation = { __typename?: 'Mutation', forgotPassword: { __typename?: 'ForgotPasswordResponse', token: string } };

export type ValidateForgotPasswordMutationVariables = Exact<{
  forgotPasswordInput: ForgotPasswordConfirmationInput;
}>;


export type ValidateForgotPasswordMutation = { __typename?: 'Mutation', validateForgotPassword: { __typename?: 'ValidateForgotPasswordResponse', message: string } };

export type AccountQueryVariables = Exact<{ [key: string]: never; }>;


export type AccountQuery = { __typename?: 'Query', account: { __typename?: 'AccountTypeResponse', role: string, user: { __typename?: 'User', email: string, id: string, name?: string | null, username?: string | null, keywords?: Array<{ __typename?: 'Keyword', id: string, keyword: string }> | null, role?: { __typename?: 'RoleResponse', id: string, name: string } | null } } };

export type LoginMutationVariables = Exact<{
  loginUserInput: LoginUserInput;
}>;


export type LoginMutation = { __typename?: 'Mutation', login: { __typename?: 'LoginResponse', access_token: string, refresh_token: string, user: { __typename?: 'User', id: string } } };

export type RefreshToAccessTokenMutationVariables = Exact<{
  refreshToAccessTokenInput: RefreshToAccessTokenInput;
}>;


export type RefreshToAccessTokenMutation = { __typename?: 'Mutation', refreshToAccessToken: { __typename?: 'SignupResponse', refresh_token: string, access_token: string } };

export type TokenConfirmationMutationVariables = Exact<{
  tokenConfirmationInput: TokenConfirmationInput;
}>;


export type TokenConfirmationMutation = { __typename?: 'Mutation', tokenConfirmation: { __typename?: 'LoginResponse', access_token: string } };

export type SignupMutationVariables = Exact<{
  signupUserInput: CreateUserInput;
}>;


export type SignupMutation = { __typename?: 'Mutation', signup: { __typename?: 'User', id: string } };

export type CreateCategoryMutationVariables = Exact<{
  name: Scalars['String']['input'];
}>;


export type CreateCategoryMutation = { __typename?: 'Mutation', createCategory: { __typename?: 'Category', id: string, name: string, slug: string } };

export type DeleteCategoryMutationVariables = Exact<{
  uniqueIdentifierInput: UniqueIdentifierInput;
}>;


export type DeleteCategoryMutation = { __typename?: 'Mutation', deleteCategory: { __typename?: 'Category', id: string, name: string, slug: string } };

export type ViewCategoryQueryVariables = Exact<{
  uniqueIdentifierInput: UniqueIdentifierInput;
}>;


export type ViewCategoryQuery = { __typename?: 'Query', viewCategory: { __typename?: 'Category', id: string, name: string, slug: string } };

export type ListCategoriesQueryVariables = Exact<{
  searchPaginationInputs: SearchPaginationArgs;
}>;


export type ListCategoriesQuery = { __typename?: 'Query', listCategories: { __typename?: 'PaginatedCategory', total: number, categories: Array<{ __typename?: 'Category', id: string, name: string, slug: string }> } };

export type UpdateCategoryMutationVariables = Exact<{
  data: UpdateCategoryInput;
  uniqueIdentifierInput: UniqueIdentifierInput;
}>;


export type UpdateCategoryMutation = { __typename?: 'Mutation', updateCategory: { __typename?: 'Category', id: string, name: string, slug: string } };

export type DeactivateUserMutationVariables = Exact<{
  deactivateUserInput: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
}>;


export type DeactivateUserMutation = { __typename?: 'Mutation', deactivateUser: { __typename?: 'SuccessResponse', success: string } };

export type UserQueryVariables = Exact<{
  email: Scalars['String']['input'];
}>;


export type UserQuery = { __typename?: 'Query', user: { __typename?: 'User', email: string, id: string, username?: string | null, keywords?: Array<{ __typename?: 'Keyword', id: string, keyword: string }> | null, role?: { __typename?: 'RoleResponse', id: string, name: string } | null } };

export type UsersQueryVariables = Exact<{
  searchPaginateInput: SearchPaginationArgs;
}>;


export type UsersQuery = { __typename?: 'Query', users?: { __typename?: 'PaginatedUser', total: number, users: Array<{ __typename?: 'User', email: string, id: string, username?: string | null, name?: string | null, deactivated: boolean, keywords?: Array<{ __typename?: 'Keyword', id: string, keyword: string }> | null, role?: { __typename?: 'RoleResponse', id: string, name: string } | null }> } | null };

export type InviteAdminMutationVariables = Exact<{
  inviteAdminInput: Array<Scalars['String']['input']> | Scalars['String']['input'];
}>;


export type InviteAdminMutation = { __typename?: 'Mutation', inviteAdmin: { __typename?: 'SuccessResponse', success: string } };

export type SetPasswordMutationVariables = Exact<{
  setPassword: SetPasswordInput;
}>;


export type SetPasswordMutation = { __typename?: 'Mutation', setPassword: { __typename?: 'LoginResponse', access_token: string } };

export type ListCoursesLibraryQueryVariables = Exact<{
  searchPaginationInputs: SearchPaginationArgs;
}>;


export type ListCoursesLibraryQuery = { __typename?: 'Query', listCoursesLibrary: { __typename?: 'PaginatedCourse', total: number, courses: Array<{ __typename?: 'CourseListResponse', description: string, id: string, name: string, price: number, thumbnail?: { __typename?: 'File', id?: string | null, fileUrl?: string | null } | null, categories: Array<{ __typename?: 'Category', id: string, name: string, slug: string }>, keywords: Array<{ __typename?: 'Keyword', id: string, keyword: string }> }> } };

export type PaymentHistoryQueryVariables = Exact<{
  paginationArgs?: InputMaybe<PaginationArgs>;
}>;


export type PaymentHistoryQuery = { __typename?: 'Query', purchaseHistoryList: { __typename?: 'PaginatedPurchase', total: number, purchases: Array<{ __typename?: 'Purchase', createdAt: any, amount: number, user: { __typename?: 'User', id: string, name?: string | null, email: string }, course: { __typename?: 'Course', id: string, name: string, status?: boolean | null, description?: string | null, thumbnail?: { __typename?: 'File', file?: string | null, id?: string | null } | null } }> } };

export type WishListQueryVariables = Exact<{
  searchPaginationInputs: SearchPaginationArgs;
}>;


export type WishListQuery = { __typename?: 'Query', wishList: { __typename?: 'PaginatedCourse', total: number, courses: Array<{ __typename?: 'CourseListResponse', createdAt: any, description: string, difficulty: number, id: string, name: string, price: number, updatedAt: any, thumbnail?: { __typename?: 'File', id?: string | null, fileUrl?: string | null } | null }> } };

export type ToggleWishlistMutationVariables = Exact<{
  toggleWishlistInput: ToggleWishlistInput;
}>;


export type ToggleWishlistMutation = { __typename?: 'Mutation', toggleWishlist: boolean };

export type UpdateWatchHistoryMutationVariables = Exact<{
  updateWatchHistoryInput: UpdateWatchHistoryInput;
}>;


export type UpdateWatchHistoryMutation = { __typename?: 'Mutation', updateWatchHistory: boolean };

export type ListNotificationsQueryVariables = Exact<{
  paginationArgs?: InputMaybe<PaginationArgs>;
}>;


export type ListNotificationsQuery = { __typename?: 'Query', listNotifications: { __typename?: 'PaginatedNotifications', total: number, notifications: Array<{ __typename?: 'Notifications', description?: string | null, id: string, read?: boolean | null }> } };

export type ToggleNotificationsMutationVariables = Exact<{
  notificationId: Scalars['String']['input'];
}>;


export type ToggleNotificationsMutation = { __typename?: 'Mutation', toggleNotifications: string };

export type StripePaymentMutationVariables = Exact<{
  stripeInputArgs: StripeInputArgs;
}>;


export type StripePaymentMutation = { __typename?: 'Mutation', stripePayment: { __typename?: 'StripeResponse', checkoutUrl: string } };

export type UpdateprofileMutationVariables = Exact<{
  updateProfileInput: UpdateProfileInput;
}>;


export type UpdateprofileMutation = { __typename?: 'Mutation', updateprofile: boolean };


export const GetPermissionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPermission"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getpermissions"}}]}}]} as unknown as DocumentNode<GetPermissionQuery, GetPermissionQueryVariables>;
export const CreateChapterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateChapter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"createChapterInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateChapterInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createChapter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"createChapterInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"createChapterInput"}}}]}]}}]} as unknown as DocumentNode<CreateChapterMutation, CreateChapterMutationVariables>;
export const DeleteChapterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteChapter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"deleteChapterInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteChapter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"deleteChapterInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"deleteChapterInput"}}}]}]}}]} as unknown as DocumentNode<DeleteChapterMutation, DeleteChapterMutationVariables>;
export const ViewChapterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ViewChapter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"viewChapterInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"viewChapter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"viewChapterInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"viewChapterInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"videos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"playtime"}}]}}]}}]}}]} as unknown as DocumentNode<ViewChapterQuery, ViewChapterQueryVariables>;
export const ListChaptersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListChapters"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"listChaptersInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ListChaptersInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationArgs"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchPaginationArgs"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listChapters"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"listChaptersInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"listChaptersInput"}}},{"kind":"Argument","name":{"kind":"Name","value":"searchPaginationArgs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationArgs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"chapters"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]} as unknown as DocumentNode<ListChaptersQuery, ListChaptersQueryVariables>;
export const ViewCourseNameDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ViewCourseName"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"viewCourseInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"viewCourse"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"viewCourseInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"viewCourseInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<ViewCourseNameQuery, ViewCourseNameQueryVariables>;
export const ListVideosDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListVideos"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"viewChaptersInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ViewChapterInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listVideos"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"viewChaptersInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"viewChaptersInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"playtime"}}]}}]}}]} as unknown as DocumentNode<ListVideosQuery, ListVideosQueryVariables>;
export const UpdateChapterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateChapter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateChapterInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"uniqueIdentifierInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateChapter"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"uniqueIdentifierInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"uniqueIdentifierInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}}]} as unknown as DocumentNode<UpdateChapterMutation, UpdateChapterMutationVariables>;
export const CreateCourseDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateCourse"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"createCourseInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateCourseInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createCourse"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"createCourseInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"createCourseInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<CreateCourseMutation, CreateCourseMutationVariables>;
export const ViewCourseDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ViewCourse"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"viewCourseInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"viewCourse"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"viewCourseInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"viewCourseInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"categories"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}}]}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"difficulty"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"keywords"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"keyword"}}]}},{"kind":"Field","name":{"kind":"Name","value":"chapters"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"videos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"playtime"}},{"kind":"Field","name":{"kind":"Name","value":"completionPercent"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnail"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"courseStatus"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"wishListed"}},{"kind":"Field","name":{"kind":"Name","value":"completionPercent"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnail"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"fileUrl"}}]}}]}}]}}]} as unknown as DocumentNode<ViewCourseQuery, ViewCourseQueryVariables>;
export const CoursesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Courses"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchPaginationArgs"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filterArgs"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"FilterCourseInputs"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sortOrderInputs"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"SortByFilters"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listCourses"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"searchPaginationInputs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}}},{"kind":"Argument","name":{"kind":"Name","value":"filterArgs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filterArgs"}}},{"kind":"Argument","name":{"kind":"Name","value":"sortOrderInputs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sortOrderInputs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"courses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"categories"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"difficulty"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"courseStatus"}},{"kind":"Field","name":{"kind":"Name","value":"wishListed"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnail"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"fileUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]} as unknown as DocumentNode<CoursesQuery, CoursesQueryVariables>;
export const ToggleCourseStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ToggleCourseStatus"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"toggleCourseInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ToggleCourseInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"uniqueIdentifierInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"toggleCourseStatus"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"toggleCourseInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"toggleCourseInput"}}},{"kind":"Argument","name":{"kind":"Name","value":"uniqueIdentifierInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"uniqueIdentifierInput"}}}]}]}}]} as unknown as DocumentNode<ToggleCourseStatusMutation, ToggleCourseStatusMutationVariables>;
export const UpdateCourseDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateCourse"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updateCourseInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateCourseInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateCourse"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"updateCourseInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updateCourseInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<UpdateCourseMutation, UpdateCourseMutationVariables>;
export const CreateKeywordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateKeyword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"createKeywordInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateKeywordInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createKeyword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"createKeywordInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"createKeywordInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<CreateKeywordMutation, CreateKeywordMutationVariables>;
export const DeleteKeywordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteKeyword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"keywordIdentifierInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteKeyword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"keywordIdentifierInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"keywordIdentifierInput"}}}]}]}}]} as unknown as DocumentNode<DeleteKeywordMutation, DeleteKeywordMutationVariables>;
export const ViewKeywordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ViewKeyword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"keywordIdentifierInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"viewKeyword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"keywordIdentifierInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"keywordIdentifierInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"keyword"}}]}}]}}]} as unknown as DocumentNode<ViewKeywordQuery, ViewKeywordQueryVariables>;
export const ListKeywordsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListKeywords"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchPaginationArgs"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listKeywords"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"searchPaginationInputs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"keywords"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"keyword"}}]}},{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]} as unknown as DocumentNode<ListKeywordsQuery, ListKeywordsQueryVariables>;
export const UpdateKeywordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateKeyword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateKeywordInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"keywordIdentifierInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateKeyword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"keywordIdentifierInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"keywordIdentifierInput"}}}]}]}}]} as unknown as DocumentNode<UpdateKeywordMutation, UpdateKeywordMutationVariables>;
export const ListBoughtCoursesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListBoughtCourses"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchPaginationArgs"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filterArgs"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"FilterCourseInputs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listBoughtCourses"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"searchPaginationInputs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}}},{"kind":"Argument","name":{"kind":"Name","value":"filterArgs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filterArgs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"boughtCourses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"users"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]} as unknown as DocumentNode<ListBoughtCoursesQuery, ListBoughtCoursesQueryVariables>;
export const ResetPasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ResetPassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"resetPasswordInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ResetPasswordInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"resetPassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"resetPasswordInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"resetPasswordInput"}}}]}]}}]} as unknown as DocumentNode<ResetPasswordMutation, ResetPasswordMutationVariables>;
export const AllVideosDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AllVideos"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchPaginationArgs"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"allVideos"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"searchPaginationInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}},{"kind":"Field","name":{"kind":"Name","value":"video"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"playtime"}}]}}]}}]}}]} as unknown as DocumentNode<AllVideosQuery, AllVideosQueryVariables>;
export const ForgotPasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ForgotPassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"forgotPasswordInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ForgotPasswordInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"forgotPassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"forgotPasswordInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"forgotPasswordInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"token"}}]}}]}}]} as unknown as DocumentNode<ForgotPasswordMutation, ForgotPasswordMutationVariables>;
export const ValidateForgotPasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ValidateForgotPassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"forgotPasswordInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ForgotPasswordConfirmationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"validateForgotPassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"forgotPasswordInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"forgotPasswordInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]} as unknown as DocumentNode<ValidateForgotPasswordMutation, ValidateForgotPasswordMutationVariables>;
export const AccountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Account"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"account"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"keywords"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"keyword"}}]}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]} as unknown as DocumentNode<AccountQuery, AccountQueryVariables>;
export const LoginDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Login"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"loginUserInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LoginUserInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"loginUserInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"loginUserInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"access_token"}},{"kind":"Field","name":{"kind":"Name","value":"refresh_token"}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]}}]} as unknown as DocumentNode<LoginMutation, LoginMutationVariables>;
export const RefreshToAccessTokenDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RefreshToAccessToken"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"refreshToAccessTokenInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"RefreshToAccessTokenInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"refreshToAccessToken"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"refreshToAccessTokenInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"refreshToAccessTokenInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"refresh_token"}},{"kind":"Field","name":{"kind":"Name","value":"access_token"}}]}}]}}]} as unknown as DocumentNode<RefreshToAccessTokenMutation, RefreshToAccessTokenMutationVariables>;
export const TokenConfirmationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"TokenConfirmation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"tokenConfirmationInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"TokenConfirmationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tokenConfirmation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"tokenConfirmationInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"tokenConfirmationInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"access_token"}}]}}]}}]} as unknown as DocumentNode<TokenConfirmationMutation, TokenConfirmationMutationVariables>;
export const SignupDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Signup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"signupUserInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateUserInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"signup"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"signupUserInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"signupUserInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<SignupMutation, SignupMutationVariables>;
export const CreateCategoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateCategory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createCategory"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}}]}}]}}]} as unknown as DocumentNode<CreateCategoryMutation, CreateCategoryMutationVariables>;
export const DeleteCategoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteCategory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"uniqueIdentifierInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteCategory"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"uniqueIdentifierInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"uniqueIdentifierInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}}]}}]}}]} as unknown as DocumentNode<DeleteCategoryMutation, DeleteCategoryMutationVariables>;
export const ViewCategoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ViewCategory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"uniqueIdentifierInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"viewCategory"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"uniqueIdentifierInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"uniqueIdentifierInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}}]}}]}}]} as unknown as DocumentNode<ViewCategoryQuery, ViewCategoryQueryVariables>;
export const ListCategoriesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListCategories"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchPaginationArgs"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listCategories"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"searchPaginationInputs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"categories"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}}]}},{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]} as unknown as DocumentNode<ListCategoriesQuery, ListCategoriesQueryVariables>;
export const UpdateCategoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateCategory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateCategoryInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"uniqueIdentifierInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UniqueIdentifierInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateCategory"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"uniqueIdentifierInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"uniqueIdentifierInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}}]}}]}}]} as unknown as DocumentNode<UpdateCategoryMutation, UpdateCategoryMutationVariables>;
export const DeactivateUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeactivateUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"deactivateUserInput"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deactivateUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"deactivateUserInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"deactivateUserInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}}]}}]}}]} as unknown as DocumentNode<DeactivateUserMutation, DeactivateUserMutationVariables>;
export const UserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"User"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"keywords"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"keyword"}}]}},{"kind":"Field","name":{"kind":"Name","value":"role"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"username"}}]}}]}}]} as unknown as DocumentNode<UserQuery, UserQueryVariables>;
export const UsersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Users"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginateInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchPaginationArgs"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"users"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"searchPaginateInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginateInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}},{"kind":"Field","name":{"kind":"Name","value":"users"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"keywords"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"keyword"}}]}},{"kind":"Field","name":{"kind":"Name","value":"role"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"deactivated"}}]}}]}}]}}]} as unknown as DocumentNode<UsersQuery, UsersQueryVariables>;
export const InviteAdminDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InviteAdmin"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"inviteAdminInput"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"inviteAdmin"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"inviteAdminInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"inviteAdminInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}}]}}]}}]} as unknown as DocumentNode<InviteAdminMutation, InviteAdminMutationVariables>;
export const SetPasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SetPassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"setPassword"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SetPasswordInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"setPassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"setPassword"},"value":{"kind":"Variable","name":{"kind":"Name","value":"setPassword"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"access_token"}}]}}]}}]} as unknown as DocumentNode<SetPasswordMutation, SetPasswordMutationVariables>;
export const ListCoursesLibraryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListCoursesLibrary"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchPaginationArgs"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listCoursesLibrary"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"searchPaginationInputs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"courses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"thumbnail"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"fileUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"categories"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}}]}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"keywords"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"keyword"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]} as unknown as DocumentNode<ListCoursesLibraryQuery, ListCoursesLibraryQueryVariables>;
export const PaymentHistoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"PaymentHistory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"paginationArgs"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"PaginationArgs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"purchaseHistoryList"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"paginationArgs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"paginationArgs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}},{"kind":"Field","name":{"kind":"Name","value":"purchases"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"course"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnail"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"file"}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]}}]}}]} as unknown as DocumentNode<PaymentHistoryQuery, PaymentHistoryQueryVariables>;
export const WishListDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"WishList"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchPaginationArgs"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"wishList"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"searchPaginationInputs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"searchPaginationInputs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"courses"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"difficulty"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnail"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"fileUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]} as unknown as DocumentNode<WishListQuery, WishListQueryVariables>;
export const ToggleWishlistDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ToggleWishlist"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"toggleWishlistInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ToggleWishlistInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"toggleWishlist"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"toggleWishlistInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"toggleWishlistInput"}}}]}]}}]} as unknown as DocumentNode<ToggleWishlistMutation, ToggleWishlistMutationVariables>;
export const UpdateWatchHistoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateWatchHistory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updateWatchHistoryInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateWatchHistoryInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateWatchHistory"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"updateWatchHistoryInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updateWatchHistoryInput"}}}]}]}}]} as unknown as DocumentNode<UpdateWatchHistoryMutation, UpdateWatchHistoryMutationVariables>;
export const ListNotificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListNotifications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"paginationArgs"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"PaginationArgs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listNotifications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"paginationArgs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"paginationArgs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"notifications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"read"}}]}},{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]} as unknown as DocumentNode<ListNotificationsQuery, ListNotificationsQueryVariables>;
export const ToggleNotificationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ToggleNotifications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"notificationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"toggleNotifications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"notificationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"notificationId"}}}]}]}}]} as unknown as DocumentNode<ToggleNotificationsMutation, ToggleNotificationsMutationVariables>;
export const StripePaymentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"StripePayment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"stripeInputArgs"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"StripeInputArgs"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"stripePayment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"stripeInputArgs"},"value":{"kind":"Variable","name":{"kind":"Name","value":"stripeInputArgs"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"checkoutUrl"}}]}}]}}]} as unknown as DocumentNode<StripePaymentMutation, StripePaymentMutationVariables>;
export const UpdateprofileDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Updateprofile"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updateProfileInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateProfileInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateprofile"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"updateProfileInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updateProfileInput"}}}]}]}}]} as unknown as DocumentNode<UpdateprofileMutation, UpdateprofileMutationVariables>;