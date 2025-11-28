// 用户数据类型定义
export interface UserData {
  id: string;
  name: string;
  message: string;
  photoUrl: string;
  createdAt: string;
}

// 表单数据类型
export interface FormData {
  name: string;
  message: string;
  photo: File | null;
}