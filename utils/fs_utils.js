import fs from "fs";
import path from "path";

export const deleteFile = (filePath) => {
  fs.promises.unlink(filePath);
};
