import { useState, useEffect } from 'react';
import { UserData, FormData } from '@/types';
import { toast } from 'sonner';

/**
 * 用于管理用户数据的自定义钩子
 */
export function useUserData() {
  const [userData, setUserData] = useState<UserData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // 从localStorage加载数据
  useEffect(() => {
    const loadData = () => {
      try {
        const storedData = localStorage.getItem('userData');
        if (storedData) {
          setUserData(JSON.parse(storedData));
        }
      } catch (error) {
        console.error('加载数据失败:', error);
        toast.error('加载数据失败，请刷新页面重试');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // 保存数据到localStorage
  const saveToLocalStorage = (data: UserData[]) => {
    try {
      localStorage.setItem('userData', JSON.stringify(data));
    } catch (error) {
      console.error('保存数据失败:', error);
      toast.error('保存数据失败');
    }
  };

  // 添加或更新用户数据
  const addOrUpdateUserData = (formData: FormData, id?: string) => {
    return new Promise<UserData>((resolve, reject) => {
      try {
        // 模拟图片上传延迟
        setTimeout(() => {
          const newData: UserData = {
            id: id || Date.now().toString(),
            name: formData.name.trim(),
            message: formData.message.trim(),
            photoUrl: formData.photo 
              ? URL.createObjectURL(formData.photo) 
              : id 
                ? userData.find(item => item.id === id)?.photoUrl || ''
                : '',
            createdAt: id 
              ? userData.find(item => item.id === id)?.createdAt || new Date().toISOString()
              : new Date().toISOString()
          };

          let updatedData: UserData[];
          if (id) {
            // 更新现有数据
            updatedData = userData.map(item => 
              item.id === id ? newData : item
            );
          } else {
            // 添加新数据
            updatedData = [newData, ...userData];
          }

          setUserData(updatedData);
          saveToLocalStorage(updatedData);
          
          if (id) {
            toast.success('数据更新成功');
          } else {
            toast.success('数据添加成功');
          }
          
          resolve(newData);
        }, 500);
      } catch (error) {
        console.error('保存用户数据失败:', error);
        toast.error('保存数据失败，请重试');
        reject(error);
      }
    });
  };

  // 删除用户数据
  const deleteUserData = (id: string) => {
    try {
      const updatedData = userData.filter(item => item.id !== id);
      setUserData(updatedData);
      saveToLocalStorage(updatedData);
      toast.success('数据删除成功');
    } catch (error) {
      console.error('删除数据失败:', error);
      toast.error('删除数据失败，请重试');
    }
  };

  // 根据ID获取用户数据
  const getUserDataById = (id: string): UserData | undefined => {
    return userData.find(item => item.id === id);
  };

  // 根据姓名搜索用户数据
  const searchUserDataByName = (name: string): UserData[] => {
    const searchTerm = name.toLowerCase().trim();
    if (!searchTerm) {
      return userData;
    }
    return userData.filter(item => 
      item.name.toLowerCase().includes(searchTerm)
    );
  };

  return {
    userData,
    loading,
    addOrUpdateUserData,
    deleteUserData,
    getUserDataById,
    searchUserDataByName
  };
}