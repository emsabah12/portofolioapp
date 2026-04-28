'use server'
import { getDriveService } from '@/lib/googleDrive';

export async function getFilesFromDrive() {
  try {
    const drive = await getDriveService();
    const folderId = process.env.DRIVE_FOLDER_ID;

    const response = await drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      fields: 'files(id, name, webContentLink, thumbnailLink)',
    });

    return { success: true, files: response.data.files };
  } catch (error) {
    console.error("Drive Error:", error);
    return { success: false, error: "Gagal mengambil data dari Google Drive" };
  }
}