import { config } from "@/config/config";
import {
  getLookupObjectPath,
  getStorageObjectJson,
} from "@/utils/storage-client";

export const getStaticLookup = async (fileName: string): Promise<any> => {
  if (!fileName) return null;

  try {
    return await getStorageObjectJson(
      config.storage.bucket,
      getLookupObjectPath(fileName),
    );
  } catch (error) {
    console.error(`Error fetching static lookup for ${fileName}:`, error);
    return null;
  }
};
