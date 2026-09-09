<!-- 虚拟列表 -->
<template>
  <!-- 容器 -->
  <div
    ref="containerRef"
    :style="{ height: containerHeight + 'px' }"
    @scroll="onScroll"
    class="virtual-list"
  >
    <!-- 撑高层 -->
    <div class="phantom" :style="{ height: totalHeight + 'px' }"></div>
    <!-- 可视内容层 -->
    <div class="content" :style="{ transform: `translateY(${offsetY}px)` }">
      <div
        v-for="item of visibleList"
        :key="item.id"
        :style="{ height: itemHeight + 'px' }"
        class="item"
      >
        <!-- 插槽：父组件决定渲染内容 -->
        <slot :item="item" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
// withDefaults给props设置默认值
const props = withDefaults(
  defineProps<{
    list: any[]
    itemHeight?: number
    containerHeight?: number
  }>(),
  {
    itemHeight: 200,
    containerHeight: 600,
  },
)
// 可视区域+上下缓冲区
const buffer = 3
// DOM元素的引用
const containerRef = ref<HTMLDivElement>()
// 总高度（phantom区撑开滚动条）
const totalHeight = computed(() => props.list.length * props.itemHeight)
// 可视区域顶部元素的索引
const startIndex = ref(0)
// 滚动监听：滚到第几项
const onScroll = () => {
  startIndex.value = Math.floor((containerRef.value?.scrollTop ?? 0) / props.itemHeight)
}
// 可见数量
const visibleCount = Math.ceil(props.containerHeight / props.itemHeight) + buffer * 2
// 可见元素集合
const visibleList = computed(() => {
  const start = Math.max(0, startIndex.value - buffer) //起点往前挪
  const end = Math.min(props.list.length, start + visibleCount)
  return props.list.slice(start, end)
})
// 把可视区向下移动offsetY，抵消容器的向上滚动
const offsetY = computed(() => {
  const start = Math.max(0, startIndex.value - buffer)
  return start * props.itemHeight
})
</script>

<style scoped>
.virtual-list {
  position: relative;
  overflow-y: auto; /*滚动条*/
}

.content {
  position: absolute;
  top: 0px;
  left: 0px;
  right: 0px;
}
.item {
  box-sizing: border-box;
}
</style>
