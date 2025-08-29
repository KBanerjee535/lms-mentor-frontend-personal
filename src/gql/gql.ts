/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 */
const documents = {
    "\nquery GetPermission {\n  getpermissions\n}\n": types.GetPermissionDocument,
    "\nmutation CreateChapter($createChapterInput: CreateChapterInput!) {\n  createChapter(createChapterInput: $createChapterInput)\n}\n": types.CreateChapterDocument,
    "\nmutation DeleteChapter($deleteChapterInput: UniqueIdentifierInput!) {\n  deleteChapter(deleteChapterInput: $deleteChapterInput)\n}\n": types.DeleteChapterDocument,
    "\nquery ViewChapter($viewChapterInput: UniqueIdentifierInput!) {\n  viewChapter(viewChapterInput: $viewChapterInput) {\n    description\n    id\n    title\n    videos {\n      description\n      filename\n      id\n      name\n      playtime\n    }\n  }\n}\n": types.ViewChapterDocument,
    "\n  query ListChapters(\n    $listChaptersInput: ListChaptersInput!\n    $searchPaginationArgs: SearchPaginationArgs!\n  ) {\n    listChapters(\n      listChaptersInput: $listChaptersInput\n      searchPaginationArgs: $searchPaginationArgs\n    ) {\n      chapters {\n        description\n        id\n        title\n      }\n      total\n    }\n  }\n": types.ListChaptersDocument,
    "\nquery ViewCourseName($viewCourseInput: UniqueIdentifierInput!) {\n  viewCourse(viewCourseInput: $viewCourseInput) {\n    name\n  }\n}\n": types.ViewCourseNameDocument,
    "\nquery ListVideos($viewChaptersInput: ViewChapterInput!) {\n  listVideos(viewChaptersInput: $viewChaptersInput) {\n    id\n    filename\n    description\n    name\n    playtime\n  }\n}\n": types.ListVideosDocument,
    "\nmutation UpdateChapter($data: UpdateChapterInput!, $uniqueIdentifierInput: UniqueIdentifierInput!) {\n  updateChapter(data: $data, uniqueIdentifierInput: $uniqueIdentifierInput) {\n    id\n    description\n    title\n  }\n}\n": types.UpdateChapterDocument,
    "\nmutation CreateCourse($createCourseInput: CreateCourseInput!) {\n  createCourse(createCourseInput: $createCourseInput) {\n    id\n  }\n}\n": types.CreateCourseDocument,
    "\nquery ViewCourse($viewCourseInput: UniqueIdentifierInput!) {\n  viewCourse(viewCourseInput: $viewCourseInput) {\n    categories {\n      id\n      name\n      slug\n    }\n    description\n    difficulty\n    id\n    name\n    price\n    keywords {\n      id\n      keyword\n    }\n    chapters {\n      description\n      id\n      title\n      videos {\n        description\n        filename\n        id\n        name\n        playtime\n        completionPercent\n        thumbnail\n      }\n    }\n    courseStatus\n    createdAt\n    updatedAt\n    wishListed\n    completionPercent\n    thumbnail {\n      id\n      fileUrl\n    }\n  }\n}\n": types.ViewCourseDocument,
    "\n query Courses(\n    $searchPaginationInputs: SearchPaginationArgs!\n    $filterArgs: FilterCourseInputs\n    $sortOrderInputs: SortByFilters\n  ) {\n    listCourses(\n      searchPaginationInputs: $searchPaginationInputs\n      filterArgs: $filterArgs\n      sortOrderInputs: $sortOrderInputs\n    ) {\n      courses {\n        id\n        categories {\n          name\n        }\n        difficulty\n        description\n        createdAt\n        name\n        price\n        courseStatus\n        wishListed\n        thumbnail {\n          id\n          fileUrl\n        }\n      }\n      total\n    }\n  }\n": types.CoursesDocument,
    "\n  mutation ToggleCourseStatus(\n    $toggleCourseInput: ToggleCourseInput!\n    $uniqueIdentifierInput: UniqueIdentifierInput!\n  ) {\n    toggleCourseStatus(\n      toggleCourseInput: $toggleCourseInput\n      uniqueIdentifierInput: $uniqueIdentifierInput\n    )\n  }\n": types.ToggleCourseStatusDocument,
    "\nmutation UpdateCourse($updateCourseInput: UpdateCourseInput!) {\n  updateCourse(updateCourseInput: $updateCourseInput) {\n    id\n  }\n}\n": types.UpdateCourseDocument,
    "\nmutation CreateKeyword($createKeywordInput: CreateKeywordInput!) {\n  createKeyword(createKeywordInput: $createKeywordInput) {\n    id\n  }\n}\n": types.CreateKeywordDocument,
    "\nmutation DeleteKeyword($keywordIdentifierInput: UniqueIdentifierInput!) {\n  deleteKeyword(keywordIdentifierInput: $keywordIdentifierInput)\n}\n": types.DeleteKeywordDocument,
    "\nquery ViewKeyword($keywordIdentifierInput: UniqueIdentifierInput!) {\n  viewKeyword(keywordIdentifierInput: $keywordIdentifierInput) {\n    id\n    keyword\n  }\n}\n": types.ViewKeywordDocument,
    "\nquery ListKeywords($searchPaginationInputs: SearchPaginationArgs!) {\n  listKeywords(searchPaginationInputs: $searchPaginationInputs) {\n    keywords {\n      id\n      keyword\n    }\n    total\n  }\n}\n": types.ListKeywordsDocument,
    "\nmutation UpdateKeyword($data: UpdateKeywordInput!, $keywordIdentifierInput: UniqueIdentifierInput!) {\n  updateKeyword(data: $data, keywordIdentifierInput: $keywordIdentifierInput)\n}\n": types.UpdateKeywordDocument,
    "\nquery ListBoughtCourses($searchPaginationInputs: SearchPaginationArgs!, $filterArgs: FilterCourseInputs) {\n  listBoughtCourses(searchPaginationInputs: $searchPaginationInputs, filterArgs: $filterArgs) {\n    boughtCourses {\n      description\n      id\n      name\n      price\n      users {\n        email\n        id\n      }\n    }\n    total\n  }\n}\n": types.ListBoughtCoursesDocument,
    "\nmutation ResetPassword($resetPasswordInput: ResetPasswordInput!) {\n  resetPassword(resetPasswordInput: $resetPasswordInput)\n}\n": types.ResetPasswordDocument,
    "\n  query AllVideos($searchPaginationInput: SearchPaginationArgs!) {\n    allVideos(searchPaginationInput: $searchPaginationInput) {\n      total\n      video {\n        description\n        filename\n        id\n        name\n        playtime\n      }\n    }\n  }\n": types.AllVideosDocument,
    "\n  mutation ForgotPassword($forgotPasswordInput: ForgotPasswordInput!) {\n    forgotPassword(forgotPasswordInput: $forgotPasswordInput) {\n      token\n    }\n  }\n": types.ForgotPasswordDocument,
    "\n  mutation ValidateForgotPassword(\n    $forgotPasswordInput: ForgotPasswordConfirmationInput!\n  ) {\n    validateForgotPassword(forgotPasswordInput: $forgotPasswordInput) {\n      message\n    }\n  }\n": types.ValidateForgotPasswordDocument,
    "\nquery Account {\n  account {\n    role\n    user {\n      email\n      id\n      keywords {\n        id\n        keyword\n      }\n      name\n      role {\n        id\n        name\n      }\n      username\n      name\n    }\n  }\n}\n": types.AccountDocument,
    "\n  mutation Login($loginUserInput: LoginUserInput!) {\n  login(loginUserInput: $loginUserInput) {\n    access_token\n    refresh_token\n    user {\n      id\n    }\n  }\n}\n": types.LoginDocument,
    "\n  mutation RefreshToAccessToken(\n    $refreshToAccessTokenInput: RefreshToAccessTokenInput!\n  ) {\n    refreshToAccessToken(\n      refreshToAccessTokenInput: $refreshToAccessTokenInput\n    ) {\n      refresh_token\n      access_token\n    }\n  }\n": types.RefreshToAccessTokenDocument,
    "\nmutation TokenConfirmation($tokenConfirmationInput: TokenConfirmationInput!) {\n  tokenConfirmation(tokenConfirmationInput: $tokenConfirmationInput) {\n    access_token\n  }\n}\n": types.TokenConfirmationDocument,
    "\nmutation Signup($signupUserInput: CreateUserInput!) {\n  signup(signupUserInput: $signupUserInput) {\n    id\n  }\n}\n": types.SignupDocument,
    "\nmutation CreateCategory($name: String!) {\n  createCategory(name: $name) {\n    id\n    name\n    slug\n  }\n}\n": types.CreateCategoryDocument,
    "\n  mutation DeleteCategory($uniqueIdentifierInput: UniqueIdentifierInput!) {\n    deleteCategory(uniqueIdentifierInput: $uniqueIdentifierInput) {\n      id\n      name\n      slug\n    }\n  }\n": types.DeleteCategoryDocument,
    "\nquery ViewCategory($uniqueIdentifierInput: UniqueIdentifierInput!) {\n  viewCategory(uniqueIdentifierInput: $uniqueIdentifierInput) {\n    id\n    name\n    slug\n  }\n}\n": types.ViewCategoryDocument,
    "\nquery ListCategories($searchPaginationInputs: SearchPaginationArgs!) {\n  listCategories(searchPaginationInputs: $searchPaginationInputs) {\n    categories {\n      id\n      name\n      slug\n    }\n    total\n  }\n}\n": types.ListCategoriesDocument,
    "\nmutation UpdateCategory($data: UpdateCategoryInput!, $uniqueIdentifierInput: UniqueIdentifierInput!) {\n  updateCategory(data: $data, uniqueIdentifierInput: $uniqueIdentifierInput) {\n    id\n    name\n    slug\n  }\n}\n": types.UpdateCategoryDocument,
    "\nmutation DeactivateUser($deactivateUserInput: [ID!]!) {\n  deactivateUser(deactivateUserInput: $deactivateUserInput) {\n    success\n  }\n}\n": types.DeactivateUserDocument,
    "\nquery User($email: String!) {\n  user(email: $email) {\n    email\n    id\n    keywords {\n      id\n      keyword\n    }\n    role {\n      id\n      name\n    }\n    username\n  }\n}\n": types.UserDocument,
    "\nquery Users($searchPaginateInput: SearchPaginationArgs!) {\n  users(searchPaginateInput: $searchPaginateInput) {\n    total\n    users {\n      email\n      id\n      keywords {\n        id\n        keyword\n      }\n      role {\n        id\n        name\n      }\n      username\n      name\n      deactivated\n    }\n  }\n}\n": types.UsersDocument,
    "\nmutation InviteAdmin($inviteAdminInput: [String!]!) {\n  inviteAdmin(inviteAdminInput: $inviteAdminInput) {\n    success\n  }\n}\n": types.InviteAdminDocument,
    "\nmutation SetPassword($setPassword: SetPasswordInput!) {\n  setPassword(setPassword: $setPassword) {\n    access_token\n  }\n}\n": types.SetPasswordDocument,
    "\nquery ListCoursesLibrary($searchPaginationInputs: SearchPaginationArgs!) {\n  listCoursesLibrary(searchPaginationInputs: $searchPaginationInputs) {\n    courses {\n      thumbnail {\n        id\n        fileUrl\n      }\n      categories {\n        id\n        name\n        slug\n      }\n      description\n      id\n      name\n      price\n      keywords {\n        id\n        keyword\n      }\n    }\n    total\n  }\n}\n": types.ListCoursesLibraryDocument,
    "\nquery PaymentHistory($paginationArgs: PaginationArgs) {\n  purchaseHistoryList(paginationArgs: $paginationArgs) {\n    total\n    purchases {\n      createdAt\n      amount\n      user {\n        id\n        name\n        email\n      }\n      course {\n        id\n        name\n        status\n        thumbnail {\n          file\n          id\n        }\n        description\n      }\n    }\n  }\n}\n": types.PaymentHistoryDocument,
    "\nquery WishList($searchPaginationInputs: SearchPaginationArgs!) {\n  wishList(searchPaginationInputs: $searchPaginationInputs) {\n     courses {\n      createdAt\n      description\n      difficulty\n      id\n      name\n      price\n      updatedAt\n      thumbnail {\n        id\n        fileUrl\n      }\n    }\n    total\n  }\n}\n": types.WishListDocument,
    "\n  mutation ToggleWishlist($toggleWishlistInput: ToggleWishlistInput!) {\n    toggleWishlist(toggleWishlistInput: $toggleWishlistInput)\n  }\n": types.ToggleWishlistDocument,
    "\nmutation UpdateWatchHistory($updateWatchHistoryInput: UpdateWatchHistoryInput!) {\n  updateWatchHistory(updateWatchHistoryInput: $updateWatchHistoryInput)\n}\n": types.UpdateWatchHistoryDocument,
    "\n  query ListNotifications($paginationArgs: PaginationArgs) {\n  listNotifications(paginationArgs: $paginationArgs) {\n    notifications {\n      description\n      id\n      read\n    }\n    total\n  }\n}\n": types.ListNotificationsDocument,
    "\nmutation ToggleNotifications($notificationId: String!) {\n  toggleNotifications(notificationId: $notificationId)\n}\n": types.ToggleNotificationsDocument,
    "\n  mutation StripePayment($stripeInputArgs: StripeInputArgs!) {\n    stripePayment(stripeInputArgs: $stripeInputArgs) {\n      checkoutUrl\n    }\n  }\n": types.StripePaymentDocument,
    "\nmutation Updateprofile($updateProfileInput: UpdateProfileInput!) {\n  updateprofile(updateProfileInput: $updateProfileInput)\n}\n": types.UpdateprofileDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery GetPermission {\n  getpermissions\n}\n"): (typeof documents)["\nquery GetPermission {\n  getpermissions\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation CreateChapter($createChapterInput: CreateChapterInput!) {\n  createChapter(createChapterInput: $createChapterInput)\n}\n"): (typeof documents)["\nmutation CreateChapter($createChapterInput: CreateChapterInput!) {\n  createChapter(createChapterInput: $createChapterInput)\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation DeleteChapter($deleteChapterInput: UniqueIdentifierInput!) {\n  deleteChapter(deleteChapterInput: $deleteChapterInput)\n}\n"): (typeof documents)["\nmutation DeleteChapter($deleteChapterInput: UniqueIdentifierInput!) {\n  deleteChapter(deleteChapterInput: $deleteChapterInput)\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery ViewChapter($viewChapterInput: UniqueIdentifierInput!) {\n  viewChapter(viewChapterInput: $viewChapterInput) {\n    description\n    id\n    title\n    videos {\n      description\n      filename\n      id\n      name\n      playtime\n    }\n  }\n}\n"): (typeof documents)["\nquery ViewChapter($viewChapterInput: UniqueIdentifierInput!) {\n  viewChapter(viewChapterInput: $viewChapterInput) {\n    description\n    id\n    title\n    videos {\n      description\n      filename\n      id\n      name\n      playtime\n    }\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListChapters(\n    $listChaptersInput: ListChaptersInput!\n    $searchPaginationArgs: SearchPaginationArgs!\n  ) {\n    listChapters(\n      listChaptersInput: $listChaptersInput\n      searchPaginationArgs: $searchPaginationArgs\n    ) {\n      chapters {\n        description\n        id\n        title\n      }\n      total\n    }\n  }\n"): (typeof documents)["\n  query ListChapters(\n    $listChaptersInput: ListChaptersInput!\n    $searchPaginationArgs: SearchPaginationArgs!\n  ) {\n    listChapters(\n      listChaptersInput: $listChaptersInput\n      searchPaginationArgs: $searchPaginationArgs\n    ) {\n      chapters {\n        description\n        id\n        title\n      }\n      total\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery ViewCourseName($viewCourseInput: UniqueIdentifierInput!) {\n  viewCourse(viewCourseInput: $viewCourseInput) {\n    name\n  }\n}\n"): (typeof documents)["\nquery ViewCourseName($viewCourseInput: UniqueIdentifierInput!) {\n  viewCourse(viewCourseInput: $viewCourseInput) {\n    name\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery ListVideos($viewChaptersInput: ViewChapterInput!) {\n  listVideos(viewChaptersInput: $viewChaptersInput) {\n    id\n    filename\n    description\n    name\n    playtime\n  }\n}\n"): (typeof documents)["\nquery ListVideos($viewChaptersInput: ViewChapterInput!) {\n  listVideos(viewChaptersInput: $viewChaptersInput) {\n    id\n    filename\n    description\n    name\n    playtime\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation UpdateChapter($data: UpdateChapterInput!, $uniqueIdentifierInput: UniqueIdentifierInput!) {\n  updateChapter(data: $data, uniqueIdentifierInput: $uniqueIdentifierInput) {\n    id\n    description\n    title\n  }\n}\n"): (typeof documents)["\nmutation UpdateChapter($data: UpdateChapterInput!, $uniqueIdentifierInput: UniqueIdentifierInput!) {\n  updateChapter(data: $data, uniqueIdentifierInput: $uniqueIdentifierInput) {\n    id\n    description\n    title\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation CreateCourse($createCourseInput: CreateCourseInput!) {\n  createCourse(createCourseInput: $createCourseInput) {\n    id\n  }\n}\n"): (typeof documents)["\nmutation CreateCourse($createCourseInput: CreateCourseInput!) {\n  createCourse(createCourseInput: $createCourseInput) {\n    id\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery ViewCourse($viewCourseInput: UniqueIdentifierInput!) {\n  viewCourse(viewCourseInput: $viewCourseInput) {\n    categories {\n      id\n      name\n      slug\n    }\n    description\n    difficulty\n    id\n    name\n    price\n    keywords {\n      id\n      keyword\n    }\n    chapters {\n      description\n      id\n      title\n      videos {\n        description\n        filename\n        id\n        name\n        playtime\n        completionPercent\n        thumbnail\n      }\n    }\n    courseStatus\n    createdAt\n    updatedAt\n    wishListed\n    completionPercent\n    thumbnail {\n      id\n      fileUrl\n    }\n  }\n}\n"): (typeof documents)["\nquery ViewCourse($viewCourseInput: UniqueIdentifierInput!) {\n  viewCourse(viewCourseInput: $viewCourseInput) {\n    categories {\n      id\n      name\n      slug\n    }\n    description\n    difficulty\n    id\n    name\n    price\n    keywords {\n      id\n      keyword\n    }\n    chapters {\n      description\n      id\n      title\n      videos {\n        description\n        filename\n        id\n        name\n        playtime\n        completionPercent\n        thumbnail\n      }\n    }\n    courseStatus\n    createdAt\n    updatedAt\n    wishListed\n    completionPercent\n    thumbnail {\n      id\n      fileUrl\n    }\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n query Courses(\n    $searchPaginationInputs: SearchPaginationArgs!\n    $filterArgs: FilterCourseInputs\n    $sortOrderInputs: SortByFilters\n  ) {\n    listCourses(\n      searchPaginationInputs: $searchPaginationInputs\n      filterArgs: $filterArgs\n      sortOrderInputs: $sortOrderInputs\n    ) {\n      courses {\n        id\n        categories {\n          name\n        }\n        difficulty\n        description\n        createdAt\n        name\n        price\n        courseStatus\n        wishListed\n        thumbnail {\n          id\n          fileUrl\n        }\n      }\n      total\n    }\n  }\n"): (typeof documents)["\n query Courses(\n    $searchPaginationInputs: SearchPaginationArgs!\n    $filterArgs: FilterCourseInputs\n    $sortOrderInputs: SortByFilters\n  ) {\n    listCourses(\n      searchPaginationInputs: $searchPaginationInputs\n      filterArgs: $filterArgs\n      sortOrderInputs: $sortOrderInputs\n    ) {\n      courses {\n        id\n        categories {\n          name\n        }\n        difficulty\n        description\n        createdAt\n        name\n        price\n        courseStatus\n        wishListed\n        thumbnail {\n          id\n          fileUrl\n        }\n      }\n      total\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ToggleCourseStatus(\n    $toggleCourseInput: ToggleCourseInput!\n    $uniqueIdentifierInput: UniqueIdentifierInput!\n  ) {\n    toggleCourseStatus(\n      toggleCourseInput: $toggleCourseInput\n      uniqueIdentifierInput: $uniqueIdentifierInput\n    )\n  }\n"): (typeof documents)["\n  mutation ToggleCourseStatus(\n    $toggleCourseInput: ToggleCourseInput!\n    $uniqueIdentifierInput: UniqueIdentifierInput!\n  ) {\n    toggleCourseStatus(\n      toggleCourseInput: $toggleCourseInput\n      uniqueIdentifierInput: $uniqueIdentifierInput\n    )\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation UpdateCourse($updateCourseInput: UpdateCourseInput!) {\n  updateCourse(updateCourseInput: $updateCourseInput) {\n    id\n  }\n}\n"): (typeof documents)["\nmutation UpdateCourse($updateCourseInput: UpdateCourseInput!) {\n  updateCourse(updateCourseInput: $updateCourseInput) {\n    id\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation CreateKeyword($createKeywordInput: CreateKeywordInput!) {\n  createKeyword(createKeywordInput: $createKeywordInput) {\n    id\n  }\n}\n"): (typeof documents)["\nmutation CreateKeyword($createKeywordInput: CreateKeywordInput!) {\n  createKeyword(createKeywordInput: $createKeywordInput) {\n    id\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation DeleteKeyword($keywordIdentifierInput: UniqueIdentifierInput!) {\n  deleteKeyword(keywordIdentifierInput: $keywordIdentifierInput)\n}\n"): (typeof documents)["\nmutation DeleteKeyword($keywordIdentifierInput: UniqueIdentifierInput!) {\n  deleteKeyword(keywordIdentifierInput: $keywordIdentifierInput)\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery ViewKeyword($keywordIdentifierInput: UniqueIdentifierInput!) {\n  viewKeyword(keywordIdentifierInput: $keywordIdentifierInput) {\n    id\n    keyword\n  }\n}\n"): (typeof documents)["\nquery ViewKeyword($keywordIdentifierInput: UniqueIdentifierInput!) {\n  viewKeyword(keywordIdentifierInput: $keywordIdentifierInput) {\n    id\n    keyword\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery ListKeywords($searchPaginationInputs: SearchPaginationArgs!) {\n  listKeywords(searchPaginationInputs: $searchPaginationInputs) {\n    keywords {\n      id\n      keyword\n    }\n    total\n  }\n}\n"): (typeof documents)["\nquery ListKeywords($searchPaginationInputs: SearchPaginationArgs!) {\n  listKeywords(searchPaginationInputs: $searchPaginationInputs) {\n    keywords {\n      id\n      keyword\n    }\n    total\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation UpdateKeyword($data: UpdateKeywordInput!, $keywordIdentifierInput: UniqueIdentifierInput!) {\n  updateKeyword(data: $data, keywordIdentifierInput: $keywordIdentifierInput)\n}\n"): (typeof documents)["\nmutation UpdateKeyword($data: UpdateKeywordInput!, $keywordIdentifierInput: UniqueIdentifierInput!) {\n  updateKeyword(data: $data, keywordIdentifierInput: $keywordIdentifierInput)\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery ListBoughtCourses($searchPaginationInputs: SearchPaginationArgs!, $filterArgs: FilterCourseInputs) {\n  listBoughtCourses(searchPaginationInputs: $searchPaginationInputs, filterArgs: $filterArgs) {\n    boughtCourses {\n      description\n      id\n      name\n      price\n      users {\n        email\n        id\n      }\n    }\n    total\n  }\n}\n"): (typeof documents)["\nquery ListBoughtCourses($searchPaginationInputs: SearchPaginationArgs!, $filterArgs: FilterCourseInputs) {\n  listBoughtCourses(searchPaginationInputs: $searchPaginationInputs, filterArgs: $filterArgs) {\n    boughtCourses {\n      description\n      id\n      name\n      price\n      users {\n        email\n        id\n      }\n    }\n    total\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation ResetPassword($resetPasswordInput: ResetPasswordInput!) {\n  resetPassword(resetPasswordInput: $resetPasswordInput)\n}\n"): (typeof documents)["\nmutation ResetPassword($resetPasswordInput: ResetPasswordInput!) {\n  resetPassword(resetPasswordInput: $resetPasswordInput)\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AllVideos($searchPaginationInput: SearchPaginationArgs!) {\n    allVideos(searchPaginationInput: $searchPaginationInput) {\n      total\n      video {\n        description\n        filename\n        id\n        name\n        playtime\n      }\n    }\n  }\n"): (typeof documents)["\n  query AllVideos($searchPaginationInput: SearchPaginationArgs!) {\n    allVideos(searchPaginationInput: $searchPaginationInput) {\n      total\n      video {\n        description\n        filename\n        id\n        name\n        playtime\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ForgotPassword($forgotPasswordInput: ForgotPasswordInput!) {\n    forgotPassword(forgotPasswordInput: $forgotPasswordInput) {\n      token\n    }\n  }\n"): (typeof documents)["\n  mutation ForgotPassword($forgotPasswordInput: ForgotPasswordInput!) {\n    forgotPassword(forgotPasswordInput: $forgotPasswordInput) {\n      token\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ValidateForgotPassword(\n    $forgotPasswordInput: ForgotPasswordConfirmationInput!\n  ) {\n    validateForgotPassword(forgotPasswordInput: $forgotPasswordInput) {\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation ValidateForgotPassword(\n    $forgotPasswordInput: ForgotPasswordConfirmationInput!\n  ) {\n    validateForgotPassword(forgotPasswordInput: $forgotPasswordInput) {\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery Account {\n  account {\n    role\n    user {\n      email\n      id\n      keywords {\n        id\n        keyword\n      }\n      name\n      role {\n        id\n        name\n      }\n      username\n      name\n    }\n  }\n}\n"): (typeof documents)["\nquery Account {\n  account {\n    role\n    user {\n      email\n      id\n      keywords {\n        id\n        keyword\n      }\n      name\n      role {\n        id\n        name\n      }\n      username\n      name\n    }\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Login($loginUserInput: LoginUserInput!) {\n  login(loginUserInput: $loginUserInput) {\n    access_token\n    refresh_token\n    user {\n      id\n    }\n  }\n}\n"): (typeof documents)["\n  mutation Login($loginUserInput: LoginUserInput!) {\n  login(loginUserInput: $loginUserInput) {\n    access_token\n    refresh_token\n    user {\n      id\n    }\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RefreshToAccessToken(\n    $refreshToAccessTokenInput: RefreshToAccessTokenInput!\n  ) {\n    refreshToAccessToken(\n      refreshToAccessTokenInput: $refreshToAccessTokenInput\n    ) {\n      refresh_token\n      access_token\n    }\n  }\n"): (typeof documents)["\n  mutation RefreshToAccessToken(\n    $refreshToAccessTokenInput: RefreshToAccessTokenInput!\n  ) {\n    refreshToAccessToken(\n      refreshToAccessTokenInput: $refreshToAccessTokenInput\n    ) {\n      refresh_token\n      access_token\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation TokenConfirmation($tokenConfirmationInput: TokenConfirmationInput!) {\n  tokenConfirmation(tokenConfirmationInput: $tokenConfirmationInput) {\n    access_token\n  }\n}\n"): (typeof documents)["\nmutation TokenConfirmation($tokenConfirmationInput: TokenConfirmationInput!) {\n  tokenConfirmation(tokenConfirmationInput: $tokenConfirmationInput) {\n    access_token\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation Signup($signupUserInput: CreateUserInput!) {\n  signup(signupUserInput: $signupUserInput) {\n    id\n  }\n}\n"): (typeof documents)["\nmutation Signup($signupUserInput: CreateUserInput!) {\n  signup(signupUserInput: $signupUserInput) {\n    id\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation CreateCategory($name: String!) {\n  createCategory(name: $name) {\n    id\n    name\n    slug\n  }\n}\n"): (typeof documents)["\nmutation CreateCategory($name: String!) {\n  createCategory(name: $name) {\n    id\n    name\n    slug\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteCategory($uniqueIdentifierInput: UniqueIdentifierInput!) {\n    deleteCategory(uniqueIdentifierInput: $uniqueIdentifierInput) {\n      id\n      name\n      slug\n    }\n  }\n"): (typeof documents)["\n  mutation DeleteCategory($uniqueIdentifierInput: UniqueIdentifierInput!) {\n    deleteCategory(uniqueIdentifierInput: $uniqueIdentifierInput) {\n      id\n      name\n      slug\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery ViewCategory($uniqueIdentifierInput: UniqueIdentifierInput!) {\n  viewCategory(uniqueIdentifierInput: $uniqueIdentifierInput) {\n    id\n    name\n    slug\n  }\n}\n"): (typeof documents)["\nquery ViewCategory($uniqueIdentifierInput: UniqueIdentifierInput!) {\n  viewCategory(uniqueIdentifierInput: $uniqueIdentifierInput) {\n    id\n    name\n    slug\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery ListCategories($searchPaginationInputs: SearchPaginationArgs!) {\n  listCategories(searchPaginationInputs: $searchPaginationInputs) {\n    categories {\n      id\n      name\n      slug\n    }\n    total\n  }\n}\n"): (typeof documents)["\nquery ListCategories($searchPaginationInputs: SearchPaginationArgs!) {\n  listCategories(searchPaginationInputs: $searchPaginationInputs) {\n    categories {\n      id\n      name\n      slug\n    }\n    total\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation UpdateCategory($data: UpdateCategoryInput!, $uniqueIdentifierInput: UniqueIdentifierInput!) {\n  updateCategory(data: $data, uniqueIdentifierInput: $uniqueIdentifierInput) {\n    id\n    name\n    slug\n  }\n}\n"): (typeof documents)["\nmutation UpdateCategory($data: UpdateCategoryInput!, $uniqueIdentifierInput: UniqueIdentifierInput!) {\n  updateCategory(data: $data, uniqueIdentifierInput: $uniqueIdentifierInput) {\n    id\n    name\n    slug\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation DeactivateUser($deactivateUserInput: [ID!]!) {\n  deactivateUser(deactivateUserInput: $deactivateUserInput) {\n    success\n  }\n}\n"): (typeof documents)["\nmutation DeactivateUser($deactivateUserInput: [ID!]!) {\n  deactivateUser(deactivateUserInput: $deactivateUserInput) {\n    success\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery User($email: String!) {\n  user(email: $email) {\n    email\n    id\n    keywords {\n      id\n      keyword\n    }\n    role {\n      id\n      name\n    }\n    username\n  }\n}\n"): (typeof documents)["\nquery User($email: String!) {\n  user(email: $email) {\n    email\n    id\n    keywords {\n      id\n      keyword\n    }\n    role {\n      id\n      name\n    }\n    username\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery Users($searchPaginateInput: SearchPaginationArgs!) {\n  users(searchPaginateInput: $searchPaginateInput) {\n    total\n    users {\n      email\n      id\n      keywords {\n        id\n        keyword\n      }\n      role {\n        id\n        name\n      }\n      username\n      name\n      deactivated\n    }\n  }\n}\n"): (typeof documents)["\nquery Users($searchPaginateInput: SearchPaginationArgs!) {\n  users(searchPaginateInput: $searchPaginateInput) {\n    total\n    users {\n      email\n      id\n      keywords {\n        id\n        keyword\n      }\n      role {\n        id\n        name\n      }\n      username\n      name\n      deactivated\n    }\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation InviteAdmin($inviteAdminInput: [String!]!) {\n  inviteAdmin(inviteAdminInput: $inviteAdminInput) {\n    success\n  }\n}\n"): (typeof documents)["\nmutation InviteAdmin($inviteAdminInput: [String!]!) {\n  inviteAdmin(inviteAdminInput: $inviteAdminInput) {\n    success\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation SetPassword($setPassword: SetPasswordInput!) {\n  setPassword(setPassword: $setPassword) {\n    access_token\n  }\n}\n"): (typeof documents)["\nmutation SetPassword($setPassword: SetPasswordInput!) {\n  setPassword(setPassword: $setPassword) {\n    access_token\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery ListCoursesLibrary($searchPaginationInputs: SearchPaginationArgs!) {\n  listCoursesLibrary(searchPaginationInputs: $searchPaginationInputs) {\n    courses {\n      thumbnail {\n        id\n        fileUrl\n      }\n      categories {\n        id\n        name\n        slug\n      }\n      description\n      id\n      name\n      price\n      keywords {\n        id\n        keyword\n      }\n    }\n    total\n  }\n}\n"): (typeof documents)["\nquery ListCoursesLibrary($searchPaginationInputs: SearchPaginationArgs!) {\n  listCoursesLibrary(searchPaginationInputs: $searchPaginationInputs) {\n    courses {\n      thumbnail {\n        id\n        fileUrl\n      }\n      categories {\n        id\n        name\n        slug\n      }\n      description\n      id\n      name\n      price\n      keywords {\n        id\n        keyword\n      }\n    }\n    total\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery PaymentHistory($paginationArgs: PaginationArgs) {\n  purchaseHistoryList(paginationArgs: $paginationArgs) {\n    total\n    purchases {\n      createdAt\n      amount\n      user {\n        id\n        name\n        email\n      }\n      course {\n        id\n        name\n        status\n        thumbnail {\n          file\n          id\n        }\n        description\n      }\n    }\n  }\n}\n"): (typeof documents)["\nquery PaymentHistory($paginationArgs: PaginationArgs) {\n  purchaseHistoryList(paginationArgs: $paginationArgs) {\n    total\n    purchases {\n      createdAt\n      amount\n      user {\n        id\n        name\n        email\n      }\n      course {\n        id\n        name\n        status\n        thumbnail {\n          file\n          id\n        }\n        description\n      }\n    }\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery WishList($searchPaginationInputs: SearchPaginationArgs!) {\n  wishList(searchPaginationInputs: $searchPaginationInputs) {\n     courses {\n      createdAt\n      description\n      difficulty\n      id\n      name\n      price\n      updatedAt\n      thumbnail {\n        id\n        fileUrl\n      }\n    }\n    total\n  }\n}\n"): (typeof documents)["\nquery WishList($searchPaginationInputs: SearchPaginationArgs!) {\n  wishList(searchPaginationInputs: $searchPaginationInputs) {\n     courses {\n      createdAt\n      description\n      difficulty\n      id\n      name\n      price\n      updatedAt\n      thumbnail {\n        id\n        fileUrl\n      }\n    }\n    total\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ToggleWishlist($toggleWishlistInput: ToggleWishlistInput!) {\n    toggleWishlist(toggleWishlistInput: $toggleWishlistInput)\n  }\n"): (typeof documents)["\n  mutation ToggleWishlist($toggleWishlistInput: ToggleWishlistInput!) {\n    toggleWishlist(toggleWishlistInput: $toggleWishlistInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation UpdateWatchHistory($updateWatchHistoryInput: UpdateWatchHistoryInput!) {\n  updateWatchHistory(updateWatchHistoryInput: $updateWatchHistoryInput)\n}\n"): (typeof documents)["\nmutation UpdateWatchHistory($updateWatchHistoryInput: UpdateWatchHistoryInput!) {\n  updateWatchHistory(updateWatchHistoryInput: $updateWatchHistoryInput)\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListNotifications($paginationArgs: PaginationArgs) {\n  listNotifications(paginationArgs: $paginationArgs) {\n    notifications {\n      description\n      id\n      read\n    }\n    total\n  }\n}\n"): (typeof documents)["\n  query ListNotifications($paginationArgs: PaginationArgs) {\n  listNotifications(paginationArgs: $paginationArgs) {\n    notifications {\n      description\n      id\n      read\n    }\n    total\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation ToggleNotifications($notificationId: String!) {\n  toggleNotifications(notificationId: $notificationId)\n}\n"): (typeof documents)["\nmutation ToggleNotifications($notificationId: String!) {\n  toggleNotifications(notificationId: $notificationId)\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation StripePayment($stripeInputArgs: StripeInputArgs!) {\n    stripePayment(stripeInputArgs: $stripeInputArgs) {\n      checkoutUrl\n    }\n  }\n"): (typeof documents)["\n  mutation StripePayment($stripeInputArgs: StripeInputArgs!) {\n    stripePayment(stripeInputArgs: $stripeInputArgs) {\n      checkoutUrl\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation Updateprofile($updateProfileInput: UpdateProfileInput!) {\n  updateprofile(updateProfileInput: $updateProfileInput)\n}\n"): (typeof documents)["\nmutation Updateprofile($updateProfileInput: UpdateProfileInput!) {\n  updateprofile(updateProfileInput: $updateProfileInput)\n}\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;