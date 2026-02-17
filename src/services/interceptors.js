// future axios/fetch interceptors can go here

export const attachToken = (headers, token) => {
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return headers;
};
