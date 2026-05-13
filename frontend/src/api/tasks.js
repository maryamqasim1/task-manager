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

export { getTasks }