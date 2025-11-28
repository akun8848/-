import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserData, FormData } from '@/types';
import { useUserData } from '@/hooks/useUserData';
import { toast } from 'sonner';

interface UserDataFormProps {
  editingData: UserData | null;
  onClose: () => void;
}

export default function UserDataForm({ editingData, onClose }: UserDataFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    message: '',
    photo: null
  });
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const { addOrUpdateUserData } = useUserData();

  // 编辑模式下填充表单数据
  useEffect(() => {
    if (editingData) {
      setFormData({
        name: editingData.name,
        message: editingData.message,
        photo: null // 重新上传照片，不保留原照片引用
      });
      setPreviewUrl(editingData.photoUrl);
    } else {
      // 重置表单
      setFormData({
        name: '',
        message: '',
        photo: null
      });
      setPreviewUrl('');
    }
  }, [editingData]);

  // 处理表单输入变化
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 处理文件上传
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // 检查文件类型
      if (!file.type.startsWith('image/')) {
        toast.error('请上传图片文件');
        return;
      }

      // 检查文件大小（限制为5MB）
      if (file.size > 5 * 1024 * 1024) {
        toast.error('图片文件不能超过5MB');
        return;
      }

      setFormData(prev => ({ ...prev, photo: file }));
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  // 移除预览图片
  const handleRemoveImage = () => {
    setFormData(prev => ({ ...prev, photo: null }));
    setPreviewUrl('');
    // 清除文件输入
    const fileInput = document.getElementById('photo') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    if (!formData.name.trim()) {
      toast.error('请输入姓名');
      return;
    }
    
    if (!formData.message.trim()) {
      toast.error('请输入个性化寄语');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await addOrUpdateUserData(formData, editingData?.id);
      onClose();
    } catch (error) {
      console.error('提交表单失败:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 姓名输入 */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            姓名 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all outline-none"
            placeholder="请输入姓名"
            required
          />
        </div>

        {/* 照片上传 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            照片
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-xl">
            <div className="space-y-1 text-center">
              <i className="fas fa-cloud-upload-alt text-3xl text-gray-400 mb-2"></i>
              <div className="flex text-sm text-gray-600 dark:text-gray-400">
                <label htmlFor="photo" className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-lg font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500 dark:focus-within:ring-blue-400">
                  <span>上传照片</span>
                  <input id="photo" name="photo" type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                </label>
                <p className="pl-1">或拖拽文件到此处</p>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                JPG, PNG 或 GIF (最大 5MB)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 照片预览 */}
      {previewUrl && (
        <div className="relative mt-4">
          <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-4 flex items-center">
            <img 
              src={previewUrl} 
              alt="Preview" 
              className="max-h-32 rounded-lg object-cover"
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              className="ml-4 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-2 rounded-full hover:bg-red-200 dark:hover:bg-red-800/30 transition-colors"
              aria-label="Remove image"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>
      )}

      {/* 寄语输入 */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          个性化寄语 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all outline-none resize-none"
          placeholder="请输入个性化寄语..."
          required
        ></textarea>
      </div>

      {/* 表单操作按钮 */}
      <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={onClose}
          className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-300"
        >
          取消
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors duration-300 flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              保存中...
            </>
          ) : (
            <>
              <i className="fas fa-save mr-2"></i>
              {editingData ? '更新数据' : '保存数据'}
            </>
          )}
        </motion.button>
      </div>
    </form>
  );
}