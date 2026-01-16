export const handleErrors = (error: any) => {
  if (error.response?.data) {
    return error.response.data;
  }
  if (error.response) {
    return error.response;
  }
  return error.message || 'An unknown error occurred';
};

export const handleAxiosError = (error: any) => {
  return error.message;
};
