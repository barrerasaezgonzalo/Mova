"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { QUADRANTS } from "@/app/constants";
import type { QuadrantId, Task } from "@/app/types";

type InsightsMap = Partial<Record<string, string>>;

interface InsightsResponse {
    insights?: InsightsMap;
    inbox?: string;
    action?: string;
    schedule?: string;
    reference?: string;
    INBOX?: string;
    ACTION?: string;
    SCHEDULE?: string;
    REFERENCE?: string;
}

interface SerializedTaskPayload {
    id: string;
    title: string;
    quadrant: QuadrantId;
    completed: boolean;
    important: boolean;
    dueDate: string | null;
}

function normalizeQuadrantKey(value: string): QuadrantId {
    const lower = value.trim().toLowerCase();
    if (lower === "do" || lower === "action") return "action" as QuadrantId;
    if (lower === "inbox" || lower === "schedule" || lower === "reference") {
        return lower as QuadrantId;
    }
    return "inbox" as QuadrantId;
}

function buildEmptyInsights(): Record<QuadrantId, string> {
    return {
        inbox: "",
        action: "",
        schedule: "",
        reference: "",
    } as Record<QuadrantId, string>;
}

export function useQuadrantInsights(tasks: Task[]) {
    const [insights, setInsights] = useState<Record<QuadrantId, string>>(
        () => buildEmptyInsights()
    );
    const [isLoadingInsights, setIsLoadingInsights] = useState<boolean>(false);
    const [refreshNonce, setRefreshNonce] = useState<number>(0);
    const requestIdRef = useRef<number>(0);

    const refreshInsights = useCallback(() => {
        setIsLoadingInsights(true);
        setInsights(buildEmptyInsights());
        setRefreshNonce((prev) => prev + 1);
    }, []);

    const serializedTasks = useMemo<string>(() => {
        const payload: SerializedTaskPayload[] = tasks.map((t) => ({
            id: t.id,
            title: t.title,
            quadrant: normalizeQuadrantKey(String(t.quadrant)),
            completed: Boolean(t.completed),
            important: Boolean(t.important),
            dueDate: t.dueDate,
        }));
        return JSON.stringify(payload);
    }, [tasks]);

    useEffect(() => {
        const currentRequestId = ++requestIdRef.current;
        const controller = new AbortController();

        const timer = setTimeout(async () => {
            if (requestIdRef.current !== currentRequestId) return;

            setIsLoadingInsights(true);
            setInsights(buildEmptyInsights());

            const payload = JSON.parse(serializedTasks) as SerializedTaskPayload[];

            if (payload.length === 0) {
                setIsLoadingInsights(false);
                return;
            }

            try {
                const response = await fetch("/api/quadrant-insights", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    signal: controller.signal,
                    body: JSON.stringify({ tasks: payload }),
                });
                const responseText = await response.text();
                
                console.log("STATUS:", response.status);
                console.log("API RESPONSE:", responseText);
                
                if (!response.ok) {
                    throw new Error(responseText);
                }
                
                const data = JSON.parse(responseText) as InsightsResponse;
                const source: Record<string, unknown> =
                    data.insights && typeof data.insights === "object"
                        ? (data.insights as Record<string, unknown>)
                        : (data as Record<string, unknown>);
                const next = buildEmptyInsights();

                for (const quadrant of QUADRANTS) {
                    const key = normalizeQuadrantKey(String(quadrant.id));
                    next[key] = "";
                }

                for (const [rawKey, text] of Object.entries(source)) {
                    if (rawKey === "insights") continue;
                    if (typeof text === "string" && text.trim().length > 0) {
                        next[normalizeQuadrantKey(rawKey)] = text.trim();
                    }
                }

                if (requestIdRef.current === currentRequestId) {
                    setInsights(next);
                }
            } catch (error) {
                if (controller.signal.aborted) return;
                console.error("Error loading quadrant insights:", error);
            } finally {
                if (requestIdRef.current === currentRequestId) {
                    setIsLoadingInsights(false);
                }
            }
        }, 0);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [serializedTasks, refreshNonce]);

    return { insights, isLoadingInsights, refreshInsights };
}