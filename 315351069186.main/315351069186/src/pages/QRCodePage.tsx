import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import QRCode from 'qrcode.react';
import { useTheme } from '@/hooks/useTheme';

export default function QRCodePage() {
  const [queryUrl, setQueryUrl] = useState<string>('');
  const [showQRCode, setShowQRCode] = useState<boolean>(false);
  const { theme, toggleTheme } = useTheme();

  // 生成查询页面的URL
  useEffect(() => {
    // 获取当前网站的基础URL
    const baseUrl = window.location.origin;
    const url = `${baseUrl}/query`;
    setQueryUrl(url);
    
    // 延迟显示二维码以获得更好的动画效果
    setTimeout(() => {
      setShowQRCode(true);
    }, 300);
  }, []);

  // 复制链接到剪贴板
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(queryUrl);
      // 可以添加一个toast提示，但这里简化处理
      alert('链接已复制到剪贴板');
    } catch (err) {
      console.error('复制失败:', err);
      // 降级方法：创建一个临时输入框
      const textArea = document.createElement('textarea');
      textArea.value = queryUrl;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        alert('链接已复制到剪贴板');
      } catch (fallbackErr) {
        console.error('降级复制方法也失败:', fallbackErr);
        alert('复制失败，请手动复制');
      }
      document.body.removeChild(textArea);
    }
  };

  // 下载二维码图片
  const downloadQRCode = () => {
    // 获取QRCode组件的canvas元素
    const canvas = document.querySelector('canvas') as HTMLCanvasElement;
    if (canvas) {
      // 创建下载链接
      const link = document.createElement('a');
      link.download = '查询页面二维码.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-blue-900 transition-colors duration-300">
      {/* 顶部导航 */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-100 dark:bg-indigo-900/50 w-10 h-10 rounded-lg flex items-center justify-center">
              <i className="fas fa-qrcode text-xl text-indigo-600 dark:text-indigo-400"></i>
            </div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">查询页面二维码</h1>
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
              onClick={() => window.history.back()}
              className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              返回
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="container mx-auto px-4 py-8 flex-grow flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto w-full"
        >
          {/* 说明文本 */}
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">扫描二维码查询数据</h2>
            <p className="text-gray-600 dark:text-gray-400">
              请将此二维码分享给用户，用户扫描后即可访问查询页面
            </p>
          </div>

          {/* 二维码卡片 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg p-8 flex flex-col items-center"
          >
            {/* 二维码容器 */}
            <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md mb-6">
              {showQRCode && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <QRCode 
                    value={queryUrl} 
                    size={240} 
                    fgColor={theme === 'dark' ? "#ffffff" : "#000000"}
                    bgColor={theme === 'dark' ? "#1f2937" : "#ffffff"}
                    level="H" 
                    includeMargin={true}
                  />
                </motion.div>
              )}
            </div>

            {/* 查询链接 */}
            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-6 overflow-hidden">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">查询页面链接：</p>
              <div className="flex items-center">
                <span className="text-sm text-gray-800 dark:text-gray-200 truncate flex-grow">
                  {queryUrl}
                </span>
                <button
                  onClick={copyToClipboard}
                  className="ml-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 p-1.5 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                  aria-label="Copy link"
                >
                  <i className="fas fa-copy"></i>
                </button>
              </div>
            </div>

            {/* 操作按钮 */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={downloadQRCode}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-300 flex items-center justify-center"
            >
              <i className="fas fa-download mr-2"></i>
              下载二维码
            </motion.button>
          </motion.div>

          {/* 使用提示 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-100 dark:border-blue-800"
          >
            <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-300 mb-2 flex items-center">
              <i className="fas fa-info-circle mr-2"></i>
              使用提示
            </h3>
            <ul className="list-disc pl-6 text-blue-700 dark:text-blue-400 space-y-2 text-sm">
              <li>用户扫描二维码后将直接进入查询页面</li>
              <li>在查询页面，用户只需输入姓名即可查询到对应的数据</li>
              <li>请妥善保管此二维码，仅限授权人员使用</li>
              <li>如有需要，您可以随时重新生成新的二维码</li>
            </ul>
          </motion.div>
        </motion.div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>© 2025 数据管理系统 - 保护您的数据安全</p>
        </div>
      </footer>
    </div>
  );
}