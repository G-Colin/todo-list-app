const express = require('express')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

let tasks = []
let nextId = 1

app.get('/', (req, res) => {
    res.json({
        message: 'Todo API is running',
        endpoints: {
            listTasks: 'GET /tasks',
            createTask: 'POST /tasks',
            updateTask: 'PUT /tasks/:id',
            deleteTask: 'DELETE /tasks/:id'
        }
    })
})

app.get('/tasks', (req, res) => {
    res.json({ tasks })
})

app.post('/tasks', (req, res) => {
    const { title, description = '', completed = false } = req.body

    if (!title || typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'Task title is required.' })
    }

    if (typeof description !== 'string') {
        return res.status(400).json({ error: 'Description must be a string.' })
    }

    if (typeof completed !== 'boolean') {
        return res.status(400).json({ error: 'Completed must be a boolean.' })
    }

    const task = {
        id: nextId++,
        title: title.trim(),
        description,
        completed,
        createdAt: new Date().toISOString()
    }

    tasks.push(task)
    res.status(201).json(task)
})

app.put('/tasks/:id', (req, res) => {
    const taskId = Number(req.params.id)
    const task = tasks.find((item) => item.id === taskId)

    if (!task) {
        return res.status(404).json({ error: 'Task not found.' })
    }

    const { title, description, completed } = req.body

    if (title !== undefined) {
        if (typeof title !== 'string' || title.trim() === '') {
            return res.status(400).json({ error: 'Task title cannot be empty.' })
        }
        task.title = title.trim()
    }

    if (description !== undefined) {
        if (typeof description !== 'string') {
            return res.status(400).json({ error: 'Description must be a string.' })
        }
        task.description = description
    }

    if (completed !== undefined) {
        if (typeof completed !== 'boolean') {
            return res.status(400).json({ error: 'Completed must be a boolean.' })
        }
        task.completed = completed
    }

    task.updatedAt = new Date().toISOString()
    res.json(task)
})

app.delete('/tasks/:id', (req, res) => {
    const taskId = Number(req.params.id)
    const taskIndex = tasks.findIndex((item) => item.id === taskId)

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found.' })
    }

    const [deletedTask] = tasks.splice(taskIndex, 1)
    res.json({ message: 'Task deleted successfully.', task: deletedTask })
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
