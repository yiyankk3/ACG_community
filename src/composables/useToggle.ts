import { useUserStore } from '@/stores/user'
import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { useRouter } from 'vue-router'

export function useToggle<T>(
  key: T,
  baseCount: MaybeRefOrGetter<number>,
  api: { isActive: (key: T) => boolean; toggle: (key: T) => void },
) {
  const userStore = useUserStore()
  const router = useRouter()

  const isActive = computed(() => api.isActive(key))
  const count = computed(() => toValue(baseCount) + (isActive.value ? 1 : 0))
  const handleToggle = () => {
    if (!userStore.token) {
      router.push('/login')
      return
    }
    api.toggle(key)
  }
  return { isActive, count, toggle: handleToggle }
}
