// 导入
import { defineStore } from "pinia";

export const useThemeStore = defineStore('theme', {

  // 数据
  state: () => {
    // false白天
    return { isDark: false }
  },
  // 方法
  actions: {
    toggleTheme() {
      this.isDark = !this.isDark
    }
  }



})