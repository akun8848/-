import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "@/hooks/useTheme";

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-blue-900 transition-colors duration-300">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl mx-auto text-center"
      >
        <div className="absolute top-4 right-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-md transition-all hover:scale-110"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <i className="fas fa-moon text-gray-700"></i>
            ) : (
              <i className="fas fa-sun text-yellow-400"></i>
            )}
          </button>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
          数据管理与查询系统
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          一站式数据管理解决方案，提供便捷的数据录入、存储和查询功能
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-xl mx-auto">
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <div className="bg-blue-100 dark:bg-blue-900/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-user-shield text-2xl text-blue-600 dark:text-blue-400"></i>
            </div>
            <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">管理员入口</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">管理用户数据、上传照片和编辑寄语</p>
            <Link 
              to="/login" 
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-full transition-colors duration-300"
            >
              登录管理后台
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <div className="bg-indigo-100 dark:bg-indigo-900/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-search text-2xl text-indigo-600 dark:text-indigo-400"></i>
            </div>
            <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">用户查询</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">查询个人寄语和照片信息</p>
            <Link 
              to="/query" 
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-full transition-colors duration-300"
            >
              前往查询页面
            </Link>
          </motion.div>
        </div>

        <footer className="mt-16 text-gray-500 dark:text-gray-400 text-sm">
          <p>© 2025 数据管理与查询系统 - 保护您的数据安全</p>
        </footer>
      </motion.div>
    </div>
  );
}