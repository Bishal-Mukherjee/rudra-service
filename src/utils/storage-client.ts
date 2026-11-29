import { config } from "@/config/config";
import { supabase } from "@/utils/supabase-client";

const DEFAULT_SIGNED_URL_EXPIRY_SECONDS = 3600;

export const parseStorageFilePath = (
  filePath: string,
): { bucket: string; path: string } => {
  const normalized = filePath.replace(/^\//, "");
  const slashIndex = normalized.indexOf("/");

  if (slashIndex === -1) {
    return { bucket: normalized, path: "" };
  }

  return {
    bucket: normalized.slice(0, slashIndex),
    path: normalized.slice(slashIndex + 1),
  };
};

export const getSignedFileUrl = async (
  filePath: string,
  expiresIn = DEFAULT_SIGNED_URL_EXPIRY_SECONDS,
): Promise<string> => {
  const { bucket, path } = parseStorageFilePath(filePath);

  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, expiresIn);

  if (error || !data?.signedUrl) {
    throw error ?? new Error("Failed to create signed URL");
  }

  return data.signedUrl;
};

export const getStorageObjectJson = async <T = unknown>(
  bucket: string,
  objectPath: string,
): Promise<T | null> => {
  const key = objectPath.replace(/^\//, "");

  try {
    const { data, error } = await supabase.storage.from(bucket).download(key);

    if (error || !data) {
      console.error("Error fetching storage object:", error);
      return null;
    }

    const body = await data.text();
    if (!body) return null;

    return JSON.parse(body) as T;
  } catch (err) {
    console.error("Error fetching storage object:", err);
    return null;
  }
};

export const getLookupObjectPath = (fileName: string): string => {
  const folder = config.storage.lookupFolder.replace(/^\/|\/$/g, "");
  const baseName = `${fileName}.json`;
  return folder ? `${folder}/${baseName}` : baseName;
};