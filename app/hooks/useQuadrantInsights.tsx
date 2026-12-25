
"use client";

import { useCallback, useState } from "react";
import type { InsightsMap, InsightsResponse, LoadingMap, QuadrantId, SerializedTaskPayload, Task } from "@/app/types";


function buildEmptyInsights(): InsightsMap {
    return {
        INBOX: "",
        ACTION: "",
        SCHEDULE: "",
        REFERENCE: "",
    };
}

function buildLoadingState(): LoadingMap {
    return {
        INBOX: false,
        ACTION: false,
        SCHEDULE: false,
        REFERENCE: false,
    };
}

export function useQuadrantInsights(tasks: Task[]) {
    const [insights, setInsights] = useState<InsightsMap>(
        buildEmptyInsights
    );

    const [loading, setLoading] = useState<LoadingMap>(
        buildLoadingState
    );

    const generateInsight = useCallback(
        async (quadrant: QuadrantId): Promise<void> => {
            if (loading[quadrant]) return;

            const quadrantTasks = tasks.filter(
                (task) => task.quadrant === quadrant
            );

            if (quadrantTasks.length === 0) return;

            setLoading((prev) => ({
                ...prev,
                [quadrant]: true,
            }));

            try {
                const payload: SerializedTaskPayload[] = quadrantTasks.map(
                    (task) => ({
                        id: task.id,
                        title: task.title,
                        quadrant: task.quadrant,
                        completed: task.completed,
                        important: task.important,
                        dueDate: task.dueDate || null,
                    })
                );

                const response = await fetch("/api/quadrant-insights", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        quadrant,
                        tasks: payload,
                    }),
                });

                const data = (await response.json()) as InsightsResponse;

                if (!response.ok) {
                    throw new Error(data.error ?? "AI request failed");
                }

                setInsights((prev) => ({
                    ...prev,
                    [quadrant]: data.insight ?? "",
                }));
            } catch (error) {
                console.error("Error generating quadrant insight:", error);
            } finally {
                setLoading((prev) => ({
                    ...prev,
                    [quadrant]: false,
                }));
            }
        },
        [tasks, loading]
    );

    return {
        insights,
        loading,
        generateInsight,
    };
}
