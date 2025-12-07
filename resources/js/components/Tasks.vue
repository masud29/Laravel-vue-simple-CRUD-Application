<template>
    <div class="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-4">My Tasks</h1>
            <button
                @click="showModal = true"
                class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
                Add New Task
            </button>
        </div>

        <div v-if="loading" class="text-center py-8">Loading tasks...</div>

        <div v-else-if="tasks.length === 0" class="text-center py-8 text-gray-500">
            No tasks yet. Create your first task!
        </div>

        <div v-else class="space-y-4">
            <div
                v-for="task in tasks"
                :key="task.id"
                class="bg-white rounded-lg shadow p-6 flex items-start justify-between"
            >
                <div class="flex-1">
                    <div class="flex items-center space-x-3 mb-2">
                        <input
                            type="checkbox"
                            :checked="task.completed"
                            @change="toggleTask(task)"
                            class="w-5 h-5 text-indigo-600 rounded"
                        />
                        <h3
                            :class="[
                                'text-lg font-semibold',
                                task.completed ? 'line-through text-gray-500' : 'text-gray-900',
                            ]"
                        >
                            {{ task.title }}
                        </h3>
                    </div>
                    <p
                        v-if="task.description"
                        :class="[
                            'text-gray-600',
                            task.completed ? 'line-through' : '',
                        ]"
                    >
                        {{ task.description }}
                    </p>
                    <p class="text-sm text-gray-400 mt-2">
                        Created: {{ formatDate(task.created_at) }}
                    </p>
                </div>
                <div class="flex space-x-2 ml-4">
                    <button
                        @click="editTask(task)"
                        class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                    >
                        Edit
                    </button>
                    <button
                        @click="deleteTask(task.id)"
                        class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>

        <!-- Modal -->
        <div
            v-if="showModal"
            class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            @click.self="closeModal"
        >
            <div class="bg-white rounded-lg p-6 w-full max-w-md">
                <h2 class="text-xl font-bold mb-4">
                    {{ editingTask ? 'Edit Task' : 'Create New Task' }}
                </h2>
                <form @submit.prevent="saveTask">
                    <div class="mb-4">
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            Title
                        </label>
                        <input
                            v-model="taskForm.title"
                            type="text"
                            required
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="Task title"
                        />
                    </div>
                    <div class="mb-4">
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>
                        <textarea
                            v-model="taskForm.description"
                            rows="3"
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="Task description"
                        ></textarea>
                    </div>
                    <div class="mb-4">
                        <label class="flex items-center">
                            <input
                                v-model="taskForm.completed"
                                type="checkbox"
                                class="mr-2"
                            />
                            <span class="text-sm text-gray-700">Completed</span>
                        </label>
                    </div>
                    <div class="flex justify-end space-x-2">
                        <button
                            type="button"
                            @click="closeModal"
                            class="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            :disabled="saving"
                            class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
                        >
                            {{ saving ? 'Saving...' : 'Save' }}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';

export default {
    name: 'Tasks',
    setup() {
        const tasks = ref([]);
        const loading = ref(true);
        const showModal = ref(false);
        const editingTask = ref(null);
        const saving = ref(false);
        const taskForm = ref({
            title: '',
            description: '',
            completed: false,
        });

        const fetchTasks = async () => {
            try {
                loading.value = true;
                const response = await axios.get('/tasks');
                tasks.value = response.data.data || response.data;
            } catch (error) {
                console.error('Error fetching tasks:', error);
            } finally {
                loading.value = false;
            }
        };

        const saveTask = async () => {
            saving.value = true;
            try {
                if (editingTask.value) {
                    await axios.put(`/tasks/${editingTask.value.id}`, taskForm.value);
                } else {
                    await axios.post('/tasks', taskForm.value);
                }
                await fetchTasks();
                closeModal();
            } catch (error) {
                console.error('Error saving task:', error);
                alert('Failed to save task. Please try again.');
            } finally {
                saving.value = false;
            }
        };

        const editTask = (task) => {
            editingTask.value = task;
            taskForm.value = {
                title: task.title,
                description: task.description || '',
                completed: task.completed,
            };
            showModal.value = true;
        };

        const deleteTask = async (id) => {
            if (!confirm('Are you sure you want to delete this task?')) {
                return;
            }
            try {
                await axios.delete(`/tasks/${id}`);
                await fetchTasks();
            } catch (error) {
                console.error('Error deleting task:', error);
                alert('Failed to delete task. Please try again.');
            }
        };

        const toggleTask = async (task) => {
            try {
                await axios.put(`/tasks/${task.id}`, {
                    ...task,
                    completed: !task.completed,
                });
                await fetchTasks();
            } catch (error) {
                console.error('Error updating task:', error);
            }
        };

        const closeModal = () => {
            showModal.value = false;
            editingTask.value = null;
            taskForm.value = {
                title: '',
                description: '',
                completed: false,
            };
        };

        const formatDate = (dateString) => {
            const date = new Date(dateString);
            return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
        };

        onMounted(() => {
            fetchTasks();
        });

        return {
            tasks,
            loading,
            showModal,
            editingTask,
            saving,
            taskForm,
            saveTask,
            editTask,
            deleteTask,
            toggleTask,
            closeModal,
            formatDate,
        };
    },
};
</script>

