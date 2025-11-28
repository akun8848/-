import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/useTheme";

// Empty component
export function Empty() {
  const { theme } = useTheme();
  
  return (
    <div className={cn("flex flex-col h-full items-center justify-center py-12 text-center")}>
      <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${
        theme === 'light' ? 'bg-gray-100' : 'bg-gray-700'
      }`}>
        <i className={`fas fa-folder-open text-4xl ${
          theme === 'light' ? 'text-gray-400' : 'text-gray-500'
        }`}></i>
      </div>
      <h3 className={`text-xl font-semibold mb-2 ${
        theme === 'light' ? 'text-gray-700' : 'text-gray-300'
      }`}>暂无数据</h3>
      <p className={`${
        theme === 'light' ? 'text-gray-500' : 'text-gray-400'
      }`}>
        还没有任何用户数据，请点击"添加新数据"按钮开始添加
      </p>
    </div>
  );
}