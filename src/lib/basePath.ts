const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH;

export const basePath =
  configuredBasePath === "/"
    ? ""
    : configuredBasePath !== undefined
      ? configuredBasePath
      : process.env.NODE_ENV === "production"
        ? "/ai-park"
        : "";
