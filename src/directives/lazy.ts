import type { Directive } from 'vue'

// Directuve：自定义指令
// 泛型<HTMLImageElement,string>:只能用在img元素上，v-lazy的值必须为字符串
export const lazy: Directive<HTMLImageElement, string> = {
  // mounted生命周期时DOM已经插入文档
  mounted(el, binding) {
    // 浏览器原生API，可见性变化时触发
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        // 判断元素是否进入视口
        if (entry.isIntersecting) {
          el.src = binding.value
          observer.unobserve(el) //加载后停止观察
        }
      })
    })
    observer.observe(el) //启动观察
  },
}
