import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUserData } from '@/hooks/useUserData';
import { useTheme } from '@/hooks/useTheme';

// 动画搜索结果组件
function AnimatedSearchResult({ 
  showResult, 
  searchResult, 
  name 
}: { 
  showResult: boolean; 
  searchResult: any; 
  name: string; 
}) {
  if (!showResult) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="max-w-md mx-auto"
    >
      {searchResult ? (
        // 找到结果
        <div id="search-result" className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden">
          {/* 结果头部 */}
          <div className="bg-gradient-to-r from-indigo-600 to-blue-600 py-6 px-8 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative mx-auto w-24 h-24 mb-4"
            >
              {searchResult.photoUrl ? (
                <img 
                  src={searchResult.photoUrl} 
                  alt={searchResult.name} 
                  className="w-full h-full rounded-full object-cover border-4 border-white/30"
                  onError={(e) => {
                    // 图片加载失败时显示默认头像
                    const target = e.target as HTMLImageElement;
                    target.src = "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=User%20default%20avatar%20profile&sign=ff5ce6315b2f8bb0c53f98a9704bfdee";
                  }}
                />
              ) : (
                <div className="w-full h-full rounded-full bg-white/30 flex items-center justify-center">
                  <i className="fas fa-user text-white text-3xl"></i>
                </div>
              )}
            </motion.div>
            <motion.h3
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="text-xl font-bold text-white"
            >
              {searchResult.name}
            </motion.h3>
          </div>

          {/* 结果内容 */}
          <div className="p-6">
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }}
            >
              <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2 flex items-center">
                <i className="fas fa-comment-alt text-indigo-500 mr-2"></i>
                个性化寄语
              </h4>
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-xl border border-indigo-100 dark:border-indigo-800">
                <p className="text-gray-700 dark:text-gray-300 italic">"{searchResult.message}"</p>
              </div>
            </motion.div>

            {/* 元信息 */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700"
            >
              <p className="text-sm text-gray-500 dark:text-gray-400">数据创建时间：{new Date(searchResult.createdAt).toLocaleDateString('zh-CN')}
              </p>
            </motion.div>
          </div>
        </div>
      ) : (
        // 未找到结果
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg p-8 text-center"
        >
          <div className="bg-red-50 dark:bg-red-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-search text-2xl text-red-500 dark:text-red-400"></i>
          </div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">未找到结果</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            抱歉，我们没有找到名为 "{name}" 的数据。<br />
            请检查输入是否正确，或联系管理员。
          </p>
          <button
            onClick={() => {
              const inputElement = document.getElementById('search-name');
              if (inputElement) {
                inputElement.focus();
              }
            }}
            className="inline-block bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium py-2 px-6 rounded-full transition-colors duration-300"
          >
            <i className="fas fa-redo-alt mr-2"></i>
            重新查询
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function QueryPage() {
  const [name, setName] = useState<string>('');
  const [searchResult, setSearchResult] = useState<any>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);
  const { searchUserDataByName } = useUserData();
  const { theme, toggleTheme } = useTheme();

  // 处理搜索
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      return;
    }
    
    setIsSearching(true);
    
    // 模拟搜索延迟
    setTimeout(() => {
      const results = searchUserDataByName(name);
      setSearchResult(results.length > 0 ? results[0] : null);
      setShowResult(true);
      setIsSearching(false);
      
      // 滚动到结果区域
      if (results.length > 0) {
        setTimeout(() => {
          const resultElement = document.getElementById('search-result');
          if (resultElement) {
            resultElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    }, 800);
  };

  // 处理输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    // 输入时隐藏结果
    setShowResult(false);
    setSearchResult(null);
  };

  // 重置搜索
  const handleReset = () => {
    setName('');
    setSearchResult(null);
    setShowResult(false);
    // 聚焦到输入框
    const inputElement = document.getElementById('search-name');
    if (inputElement) {
      inputElement.focus();
    }
  };

  // 页面加载时自动聚焦
  useEffect(() => {
    const inputElement = document.getElementById('search-name');
    if (inputElement) {
      inputElement.focus();
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-blue-900 transition-colors duration-300">
      {/* 顶部导航 */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-100 dark:bg-indigo-900/50 w-10 h-10 rounded-lg flex items-center justify-center">
              <i className="fas fa-search text-xl text-indigo-600 dark:text-indigo-400"></i>
            </div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">用户数据查询</h1>
          </div>
          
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
        </div>
      </header>

      {/* 主内容区 */}
      <main className="container mx-auto px-4 py-8 flex-grow flex flex-col">
        {/* 查询表单卡片 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg p-8 mb-8"
        >
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">数据查询</h2>
            <p className="text-gray-500 dark:text-gray-400">输入姓名查询您的个性化寄语和照片</p>
          </div>

          <form onSubmit={handleSearch} className="space-y-6">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <i className="fas fa-user"></i>
              </span>
              <input
                type="text"
                id="search-name"
                value={name}
                onChange={handleInputChange}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all outline-none"
                placeholder="请输入您的姓名"
                autoComplete="off"
              />
              {name && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <i className="fas fa-times-circle"></i>
                </button>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSearching || !name.trim()}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center"
            >
              {isSearching ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  查询中...
                </>
              ) : (
                <>
                  <i className="fas fa-search mr-2"></i>
                  开始查询
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* 查询结果卡片 */}
        <AnimatedSearchResult 
          showResult={showResult} 
          searchResult={searchResult} 
          name={name} 
        />
      </main>

      {/* 页脚 */}
      <footer className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>© 2025 数据查询系统 - 保护您的隐私</p>
        </div>
      </footer>
    </div>
  );
}