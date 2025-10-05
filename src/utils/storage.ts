import { supabase } from '@/integrations/supabase/client';

export class StorageService {
  static async uploadFile(
    bucket: string,
    filePath: string,
    file: File,
    options?: { upsert?: boolean }
  ): Promise<{ data: { path: string } | null; error: any }> {
    try {
      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: options?.upsert || false,
        });

      return { data, error };
    } catch (error) {
      return { data: null, error };
    }
  }

  static async deleteFile(bucket: string, filePath: string): Promise<{ error: any }> {
    try {
      const { error } = await supabase.storage.from(bucket).remove([filePath]);
      return { error };
    } catch (error) {
      return { error };
    }
  }

  static getPublicUrl(bucket: string, filePath: string): string {
    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return data.publicUrl;
  }

  static async uploadAvatar(userId: string, file: File): Promise<{ url: string | null; error: any }> {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/avatar.${fileExt}`;

    const { data, error } = await this.uploadFile('avatars', fileName, file, { upsert: true });

    if (error) {
      return { url: null, error };
    }

    const url = this.getPublicUrl('avatars', fileName);
    return { url, error: null };
  }

  static async uploadBatchImage(batchId: string, file: File): Promise<{ url: string | null; error: any }> {
    const fileExt = file.name.split('.').pop();
    const fileName = `batch-${batchId}.${fileExt}`;

    const { data, error } = await this.uploadFile('batch-images', fileName, file, { upsert: true });

    if (error) {
      return { url: null, error };
    }

    const url = this.getPublicUrl('batch-images', fileName);
    return { url, error: null };
  }

  static async uploadQuestionMedia(questionId: string, file: File): Promise<{ url: string | null; error: any }> {
    const fileExt = file.name.split('.').pop();
    const fileName = `question-${questionId}.${fileExt}`;

    const { data, error } = await this.uploadFile('question-media', fileName, file);

    if (error) {
      return { url: null, error };
    }

    const url = this.getPublicUrl('question-media', fileName);
    return { url, error: null };
  }

  static async uploadBulkFile(fileName: string, file: File): Promise<{ url: string | null; error: any }> {
    const filePath = `bulk/${Date.now()}_${fileName}`;
    const { data, error } = await this.uploadFile('bulk-uploads', filePath, file);
    
    if (error) {
      return { url: null, error };
    }
    
    const url = this.getPublicUrl('bulk-uploads', data?.path || filePath);
    return { url, error: null };
  }
}