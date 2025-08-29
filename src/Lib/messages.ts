export const messages = {
  successMessage: {
    login: 'Logged in successfully!',
    videoUpload: 'Video uploaded successfully',
    updateProfile: 'Profile updated successfully',
    resetPassword: 'Password reset successfully',
    setPassword: 'Password set successfully',
    create: (title: string) => `${title} created successfully`,
    update: (title: string) => `${title} updated successfully`,
    delete: (title: string) => `${title} deleted successfully`,
    emailSent: (email: string) => `Email has been sent to ${email}`,
  },
  errorMessages: {
    required: 'This field is required!',
    email: 'Please enter a valid email',
    passwordPattern: 'The passwords did not match',
    passwordLength: (length: number) =>
      `Password should have at least ${length} letters`,
  },
};
