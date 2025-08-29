import appConfig from "./appConfig";

export const apiConfig = {
  videoUpload: 'upload/upload-video',
  streamVideo: (id: string, token: string) =>
    `${appConfig.videoUploadURL}/stream/?id=${id}&access_token=${token}`,
};
