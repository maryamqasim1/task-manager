const BASE_URL = "http://localhost:5026/api"

const getTasks = async () => {
    try {
        const response = await fetch(`${BASE_URL}/tasks`);

        if (!response.ok)
            throw new Error('Failed to fetch tasks')

        return await response.json()
    }
    catch (error) {
        throw error
    }
}

const deleteTask = async (id) => {
    try {
        const response = await fetch(`${BASE_URL}/tasks/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok)
            throw new Error('Failed to delete task')
    }
    catch (error) {
        throw error
    }
}

const toggleTaskStatus = async (id) => {
    try {
        const response = await fetch(`${BASE_URL}/tasks/${id}`, {
            method: 'PATCH'
        });

        if (!response.ok)
            throw new Error('Failed to toggle task status')
    }
    catch (error) {
        throw error
    }
}

export { getTasks, deleteTask, toggleTaskStatus }