
"use client";

import {
    useEffect,
    useState,
    type FormEvent,
    type DragEvent
} from "react";
import { QuadrantId, Task } from "../types";
import { useAuth } from "@/app/hooks/useAuth";
import {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from "../services/Tasks";

export function useTasks() {
    const { user } = useAuth();

    const [tasks, setTasks] = useState<Task[]>([]);
    const [title, setTitle] = useState<string>("");
    const [important, setImportant] = useState<boolean>(false);
    const [dueDate, setDueDate] = useState<string>("");
    const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
    const [dragOverQuadrant, setDragOverQuadrant] = useState<QuadrantId | null>(null);
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
    const [logoutUser, setLogoutUser] = useState(false);

    // Cargar tareas
    useEffect(() => {
        let active = true;

        const loadTasks = async () => {
            if (!user) {
                setTasks([]);
                return;
            }

            try {
                const data = await getTasks();

                if (active) {
                    setTasks(data);
                }
            } catch (error) {
                console.error("Error loading tasks:", error);
            }
        };

        loadTasks();

        return () => {
            active = false;
        };
    }, [user]);

    // Crear tarea
    const handleAddTask = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const trimmedTitle = title.trim();

        if (!trimmedTitle || !user) return;

        const newTask: Omit<Task, "id"> = {
            title: trimmedTitle,
            important,
            dueDate,
            note: "",
            completed: false,
            quadrant: important ? "do" : "inbox",
        };

        try {
            const createdTask = await createTask(user.id, newTask);

            setTasks((prev) => [createdTask, ...prev]);
            setTitle("");
            setImportant(false);
            setDueDate("");
        } catch (error) {
            console.error("Error creating task:", error);
        }
    };

    // Completar tarea
    const handleToggleComplete = async (id: string) => {
        const task = tasks.find((item) => item.id === id);

        if (!task) return;

        const updatedTask: Task = {
            ...task,
            completed: !task.completed,
        };

        try {
            await updateTask(updatedTask);

            setTasks((prev) =>
                prev.map((item) =>
                    item.id === id ? updatedTask : item
                )
            );
        } catch (error) {
            console.error("Error completing task:", error);
        }
    };

    // Mostrar / ocultar nota
    const handleToggleNote = (id: string) => {
        setExpandedTaskId((prev) => (prev === id ? null : id));
    };

    // Logout
    const handleLogoutUser = () => {
        setLogoutUser(true);
        setOpenMenuId(null);
    };

    // Solicitar eliminación
    const handleRequestDelete = (task: Task) => {
        setTaskToDelete(task);
        setOpenMenuId(null);
    };

    // Confirmar eliminación
    const handleConfirmDelete = async () => {
        if (!taskToDelete) return;

        try {
            await deleteTask(taskToDelete.id);

            setTasks((prev) =>
                prev.filter((task) => task.id !== taskToDelete.id)
            );

            if (expandedTaskId === taskToDelete.id) {
                setExpandedTaskId(null);
            }

            setTaskToDelete(null);
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    };

    // Abrir edición
    const handleOpenEdit = (task: Task) => {
        setEditingTask({ ...task });
        setOpenMenuId(null);
    };

    // Guardar edición
    const handleSaveEdit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!editingTask || !editingTask.title.trim()) return;

        const updatedTask: Task = {
            ...editingTask,
            title: editingTask.title.trim(),
            quadrant: editingTask.important ? "do" : editingTask.quadrant,
        };

        try {
            await updateTask(updatedTask);

            setTasks((prev) =>
                prev.map((task) =>
                    task.id === editingTask.id ? updatedTask : task
                )
            );

            setEditingTask(null);
        } catch (error) {
            console.error("Error updating task:", error);
        }
    };

    // Drag & Drop
    const handleDragStart = (e: DragEvent<HTMLLIElement>, taskId: string) => {
        setDraggedTaskId(taskId);
        e.dataTransfer.setData("text/plain", taskId);
        e.dataTransfer.effectAllowed = "move";
    };

    const handleDragOver = (
        e: DragEvent<HTMLDivElement>,
        quadrantId: QuadrantId
    ) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";

        if (dragOverQuadrant !== quadrantId) {
            setDragOverQuadrant(quadrantId);
        }
    };

    const handleDragLeave = () => {
        setDragOverQuadrant(null);
    };

    const handleDrop = async (
        e: DragEvent<HTMLDivElement>,
        targetQuadrant: QuadrantId
    ) => {
        e.preventDefault();

        const taskId = e.dataTransfer.getData("text/plain") || draggedTaskId;

        if (!taskId) return;

        const task = tasks.find((item) => item.id === taskId);

        setDraggedTaskId(null);
        setDragOverQuadrant(null);

        if (!task || task.quadrant === targetQuadrant) return;

        const updatedTask: Task = {
            ...task,
            quadrant: targetQuadrant,
        };

        try {
            await updateTask(updatedTask);

            setTasks((prev) =>
                prev.map((item) =>
                    item.id === taskId ? updatedTask : item
                )
            );
        } catch (error) {
            console.error("Error moving task:", error);
        }
    };

    return {
        openMenuId,
        setOpenMenuId,
        tasks,
        setTasks,
        expandedTaskId,
        setExpandedTaskId,
        taskToDelete,
        setTaskToDelete,
        editingTask,
        setEditingTask,
        draggedTaskId,
        setDraggedTaskId,
        dragOverQuadrant,
        setDragOverQuadrant,
        handleAddTask,
        important,
        setImportant,
        dueDate,
        setDueDate,
        title,
        setTitle,
        handleRequestDelete,
        handleConfirmDelete,
        handleOpenEdit,
        handleSaveEdit,
        handleDragStart,
        handleDragOver,
        handleDragLeave,
        handleDrop,
        handleToggleComplete,
        handleToggleNote,
        handleLogoutUser,
        logoutUser,
        setLogoutUser,
    };
}
