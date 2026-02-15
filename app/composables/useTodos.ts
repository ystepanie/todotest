import type { Todo, TodoFilter } from '~/types/todo'

const STORAGE_KEY = 'nuxt-todos'

export function useTodos() {
  const todos = useState<Todo[]>('todos', () => [])
  const filter = useState<TodoFilter>('todos-filter', () => 'all')
  const loaded = useState<boolean>('todos-loaded', () => false)

  const filteredTodos = computed(() => {
    if (filter.value === 'active') {
      return todos.value.filter((todo) => !todo.completed)
    }

    if (filter.value === 'completed') {
      return todos.value.filter((todo) => todo.completed)
    }

    return todos.value
  })

  const remainingCount = computed(() => todos.value.filter((todo) => !todo.completed).length)

  const completedCount = computed(() => todos.value.filter((todo) => todo.completed).length)

  const addTodo = (title: string) => {
    const trimmed = title.trim()
    if (!trimmed) {
      return
    }

    todos.value.unshift({
      id: crypto.randomUUID(),
      title: trimmed,
      completed: false,
      createdAt: new Date().toISOString()
    })
  }

  const toggleTodo = (id: string) => {
    const target = todos.value.find((todo) => todo.id === id)
    if (!target) {
      return
    }

    target.completed = !target.completed
  }

  const removeTodo = (id: string) => {
    todos.value = todos.value.filter((todo) => todo.id !== id)
  }

  const clearCompleted = () => {
    todos.value = todos.value.filter((todo) => !todo.completed)
  }

  onMounted(() => {
    if (!process.client || loaded.value) {
      return
    }

    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          todos.value = parsed
        }
      } catch {
        todos.value = []
      }
    }

    loaded.value = true
  })

  watch(
    todos,
    (value) => {
      if (!process.client || !loaded.value) {
        return
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    },
    { deep: true }
  )

  return {
    todos,
    filter,
    filteredTodos,
    remainingCount,
    completedCount,
    addTodo,
    toggleTodo,
    removeTodo,
    clearCompleted
  }
}
