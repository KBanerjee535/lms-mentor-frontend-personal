import { useState } from 'react';
import { toast } from 'react-toastify';

import appConfig from 'Lib/appConfig';
import { FileUploadData } from '../course.interface';

export default function useFileUpload() {
  const token = localStorage.getItem(appConfig.storage.token);
  const [imageUploadData, setImageUploadData] = useState<FileUploadData>();
  const [uploadLoadingState, setUploadLoadingState] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files || e.target.files.length === 0) {
      toast.error('No file selected');
      return;
    }

    try {
      const file = e.target.files[0];
      if (!['image/png', 'image/jpeg'].includes(file.type)) {
        toast.error('Unsupported file type. Please upload a .png or .jpg file.');
        return;
      }

      const fileData = new FormData();

      // GraphQL multipart request structure
      fileData.append(
        'operations',
        JSON.stringify({
          query: `mutation UploadFiles($uploadFileInput: UploadFileInput!) {
            uploadFiles(uploadFileInput: $uploadFileInput) {
              id
              fileUrl
            }
          }`,
          variables: {
            uploadFileInput: { file: null },
          },
        })
      );

      fileData.append(
        'map',
        JSON.stringify({
          '0': ['variables.uploadFileInput.file'],
        })
      );

      fileData.append('0', file);

      // Set Authorization header
      const headers = new Headers();
      headers.append('Authorization', `Bearer ${token}`);

      setUploadLoadingState(true);

      // Send request
      const response = await fetch(String(appConfig.api.graphql), {
        method: 'POST',
        headers: headers, // Let FormData handle content type
        body: fileData,
      });

      const responseBody = await response.json();

      // Handle errors
      if (responseBody.errors) {
        setUploadLoadingState(false);
        toast.error(responseBody.errors.map((e: any) => e.message).join(', '));
        return;
      }

      // Update state with uploaded file data
      setImageUploadData({
        id: responseBody.data.uploadFiles.id,
        fileUrl: responseBody.data.uploadFiles.fileUrl || null,
      });
      setUploadLoadingState(false);
      setSuccessMessage('File uploaded successfully');
    } catch (error: any) {
      console.error('Upload failed:', error);
      toast.error('An error occurred during file upload');
      setUploadLoadingState(false);
    }
  }

  return {
    handleFileChange,
    imageUploadData,
    uploadLoadingState,
    setImageUploadData,
    successMessage,
  };
}

