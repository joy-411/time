"use client";

import { useState, useEffect, useCallback } from "react";
import type { Entry } from "@/types";

interface UseJournalOptions {
  page?: number;
  limit?: number;
  mood?: string;
  tag?: string;
}

export function useJournal(options: UseJournalOptions = {}) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchEntries = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: String(options.page || 1),
        limit: String(options.limit || 10),
      });

      if (options.mood) params.set("mood", options.mood);
      if (options.tag) params.set("tag", options.tag);

      const response = await fetch(`/api/entries?${params}`);
      const data = await response.json();

      setEntries(data.entries);
      setPagination(data.pagination);
    } catch (err) {
      setError("Failed to fetch entries");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [options.page, options.limit, options.mood, options.tag]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const createEntry = async (data: Partial<Entry>) => {
    const response = await fetch("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to create entry");
    }

    await fetchEntries();
    return response.json();
  };

  const updateEntry = async (id: string, data: Partial<Entry>) => {
    const response = await fetch(`/api/entries/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to update entry");
    }

    await fetchEntries();
    return response.json();
  };

  const deleteEntry = async (id: string) => {
    const response = await fetch(`/api/entries/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete entry");
    }

    await fetchEntries();
  };

  return {
    entries,
    loading,
    error,
    pagination,
    createEntry,
    updateEntry,
    deleteEntry,
    refetch: fetchEntries,
  };
}
