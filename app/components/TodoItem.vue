<script setup lang="ts">
import type { Todo } from '~/types/todo'

defineProps<{
  todo: Todo
}>()

const emit = defineEmits<{
  toggle: [id: string]
  remove: [id: string]
}>()
</script>

<template>
  <li class="todo-item">
    <label class="check-wrap">
      <input
        type="checkbox"
        :checked="todo.completed"
        @change="emit('toggle', todo.id)"
      />
      <span :class="{ done: todo.completed }">{{ todo.title }}</span>
    </label>
    <button class="delete-btn" @click="emit('remove', todo.id)">삭제</button>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.65rem;
  padding: 0.75rem 0.9rem;
  background: #fff;
}

.check-wrap {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex: 1;
  min-width: 0;
}

span {
  overflow-wrap: anywhere;
}

.done {
  color: #6b7280;
  text-decoration: line-through;
}

.delete-btn {
  border: 0;
  border-radius: 0.55rem;
  background: #fee2e2;
  color: #991b1b;
  padding: 0.35rem 0.7rem;
  cursor: pointer;
}

.delete-btn:hover {
  background: #fecaca;
}
</style>
