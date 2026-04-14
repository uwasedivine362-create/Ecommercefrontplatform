import { isAxiosError } from "axios";

export const getErrorMessage = (error: unknown, fallback = "Something went wrong") => {
  if (error instanceof Error && error.message) return error.message;

  if (isAxiosError(error)) {
    const responseMessage = error.response?.data?.message;
    if (typeof responseMessage === "string" && responseMessage) return responseMessage;
  }

  return fallback;
};
