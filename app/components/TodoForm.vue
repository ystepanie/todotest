<script setup lang="ts">
const title = ref('')

const emit = defineEmits<{
  add: [title: string]
}>()

const submit = () => {
  emit('add', title.value)
  title.value = ''
}
</script>

<template>
  <form class="todo-form" @submit.prevent="submit">
    <input
      v-model="title"
      type="text"
      placeholder="할 일을 입력하세요"
      maxlength="120"
      class="todo-input"
    />
    <button type="submit" class="submit-btn">추가</button>
  </form>
</template>

<style scoped>
.todo-form {
  display: flex;
  gap: 0.75rem;
}

.todo-input {
  flex: 1;
  padding: 0.8rem 0.9rem;
  border: 1px solid #d1d5db;
  border-radius: 0.65rem;
  font-size: 0.95rem;
}

.todo-input:focus {
  outline: 2px solid #93c5fd;
  border-color: #60a5fa;
}

.submit-btn {
  border: 0;
  border-radius: 0.65rem;
  background: #2563eb;
  color: #fff;
  font-weight: 600;
  padding: 0 1rem;
  cursor: pointer;
}

.submit-btn:hover {
  background: #1d4ed8;
}
</style>
