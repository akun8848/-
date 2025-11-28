import { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { useUserData } from '@/hooks/useUserData';
import { UserData } from '@/types';
import UserDataForm from '@/components/UserDataForm';
import UserList from '@/components/UserList';
import { useTheme } from '@/hooks/useTheme';

export default function AdminPage() {
  const [editingData, setEditingData] = useState<UserData | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  const { logout } = useContext(AuthContext);
  const { userData, loading } = useUserData();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleEdit = (data: UserData) => {
    setEditingData(data);
    setShowForm(true);
    // 滚动到表单顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingData(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* 顶部导航栏 */}
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-100 dark:bg-blue-900/50 w-10 h-10 rounded-lg flex items-center justify-center">
              <i className="fas fa-user-shield text-xl text-blue-600 dark:text-blue-400"></i>
            </div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">数据管理后台</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <i className="fas fa-moon text-gray-700"></i>
              ) : (
                <i className="fas fa-sun text-yellow-400"></i>
              )}
            </button>
            
            <button
              onClick={() => navigate('/qr-code')}
              className="bg-indigo-100 dark:bg-indigo-900/50 hover:bg-indigo-200 dark:hover:bg-indigo-800/50 text-indigo-600 dark:text-indigo-400 px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
            >
              <i className="fas fa-qrcode mr-2"></i>
              查看二维码
            </button>
            
            <button
              onClick={handleLogout}
              className="bg-red-100 dark:bg-red-900/50 hover:bg-red-200 dark:hover:bg-red-800/50 text-red-600 dark:text-red-400 px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
            >
              <i className="fas fa-sign-out-alt mr-2"></i>
              退出登录
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="container mx-auto px-4 py-8">
        {/* 操作栏 */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">用户数据管理</h2>
            <p className="text-gray-600 dark:text-gray-400">管理和查看所有用户数据，包括姓名、寄语和照片</p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-colors duration-300 flex items-center"
          >
            <i className="fas fa-plus-circle mr-2"></i>
            添加新数据
          </motion.button>
        </div>

        {/* 数据统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex items-center space-x-4"
          >
            <div className="bg-blue-100 dark:bg-blue-900/50 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="fas fa-users text-xl text-blue-600 dark:text-blue-400"></i>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm">总用户数</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{userData.length}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex items-center space-x-4"
          >
            <div className="bg-green-100 dark:bg-green-900/50 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="fas fa-image text-xl text-green-600 dark:text-green-400"></i>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm">已上传照片</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {userData.filter(user => user.photoUrl).length}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex items-center space-x-4"
          >
            <div className="bg-purple-100 dark:bg-purple-900/50 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="fas fa-comment-alt text-xl text-purple-600 dark:text-purple-400"></i>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm">已添加寄语</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {userData.filter(user => user.message).length}
              </p>
            </div>
          </motion.div>
        </div>

        {/* 数据表单（条件渲染） */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                {editingData ? '编辑用户数据' : '添加用户数据'}
              </h3>
              <button
                onClick={handleFormClose}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <UserDataForm 
              editingData={editingData} 
              onClose={handleFormClose} 
            />
          </motion.div>
        )}

        {/* 用户数据列表 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <UserList 
            onEdit={handleEdit}
            loading={loading}
          />
        </motion.div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white dark:bg-gray-800 shadow-inner mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>© 2025 数据管理后台 - 保护您的数据安全</p>
        </div>
      </footer>
    </div>
  );
}