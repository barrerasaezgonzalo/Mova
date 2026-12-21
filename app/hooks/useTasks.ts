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

function getErrorMessage(error: unknown): string {
    if (error instanceof Error) return error.message;
    if (typeof error === "object" && error !== null) {
        const record = error as {
            message?: string;
            code?: string;
            details?: string;
        };
        return [record.code, record.message, record.details]
            .filter((part): part is string => Boolean(part))
            .join(" | ") || "Unknown error";
    }
    return String(error);
}

export function useTasks() {
    const { user } = useAuth();
    const userId = user?.id ?? null;

    const [tasks, setTasks] = useState<Task[]>([]);
    const [tasksError, setTasksError] = useState<string | null>(null);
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

    useEffect(() => {
        let active = true;

        const loadTasks = async () => {
            if (!userId) {
                setTasks([]);
                return;
            }

            try {
                setTasksError(null);
                const data = await getTasks();

                if (active) {
                    setTasks(data);
                }
            } catch (error) {
                console.error("Error loading tasks:", getErrorMessage(error));
                if (active) {
                    setTasksError(getErrorMessage(error));
                }
            }
        };

        loadTasks();

        return () => {
            active = false;
        };
    }, [userId]);

    const handleAddTask = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const trimmedTitle = title.trim();

        if (!trimmedTitle || !userId) return;

        const newTask: Omit<Task, "id"> = {
            title: trimmedTitle,
            important,
            dueDate,
            note: "",
            completed: false,
            quadrant: (important ? "action" : "inbox") as QuadrantId,
        };

        try {
            setTasksError(null);
            const createdTask = await createTask(userId, newTask);

            setTasks((prev) => [createdTask, ...prev]);
            setTitle("");
            setImportant(false);
            setDueDate("");
        } catch (error) {
            const message = getErrorMessage(error);
            console.error("Error creating task:", message);
            setTasksError(message);
        }
    };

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
            console.error("Error completing task:", getErrorMessage(error));
        }
    };

    const handleToggleNote = (id: string) => {
        setExpandedTaskId((prev) => (prev === id ? null : id));
    };

    const handleLogoutUser = () => {
        setLogoutUser(true);
        setOpenMenuId(null);
    };

    const handleRequestDelete = (task: Task) => {
        setTaskToDelete(task);
        setOpenMenuId(null);
    };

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
            console.error("Error deleting task:", getErrorMessage(error));
        }
    };

    const handleOpenEdit = (task: Task) => {
        setEditingTask({ ...task });
        setOpenMenuId(null);
    };

    const handleSaveEdit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!editingTask || !editingTask.title.trim()) return;

        const updatedTask: Task = {
            ...editingTask,
            title: editingTask.title.trim(),
            quadrant: (editingTask.important ? "action" : editingTask.quadrant) as QuadrantId,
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
            console.error("Error updating task:", getErrorMessage(error));
        }
    };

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

        const previousTasks = tasks;
        const task = tasks.find((item) => item.id === taskId);

        setDraggedTaskId(null);
        setDragOverQuadrant(null);

        if (!task || task.quadrant === targetQuadrant) return;

        const updatedTask: Task = {
            ...task,
            quadrant: targetQuadrant,
        };

        setTasks((prev) =>
            prev.map((item) => (item.id === taskId ? updatedTask : item))
        );

        try {
            await updateTask(updatedTask);
            setTasksError(null);
        } catch (error) {
            const message = getErrorMessage(error);
            console.error("Error moving task:", message);
            setTasksError(message);
            setTasks(previousTasks);
        }
    };

    return {
        openMenuId,
        setOpenMenuId,
        tasks,
        tasksError,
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