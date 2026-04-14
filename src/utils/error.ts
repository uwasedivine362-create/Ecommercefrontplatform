import { isAxiosError } from "axios";

export const getErrorMessage = (error: unknown, fallback = "Something went wrong"): string => {
  if (error instanceof Error && error.message) return error.message;

  if (isAxiosError(error)) {
    const responseMessage = error.response?.data?.message;
    if (typeof responseMessage === "string" && responseMessage) return responseMessage;
  }

  if (typeof error === "string" && error) return error;

  return fallback;
};
