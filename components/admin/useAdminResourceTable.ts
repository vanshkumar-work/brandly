"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { ToastMessage } from "@/components/admin/ToastBanner";

export function useAdminResourceTable<T extends { id: string }>({
  basePath,
  apiPath,
  items,
  selectedIdFromUrl,
}: {
  basePath: string;
  apiPath: string;
  items: T[];
  selectedIdFromUrl?: string;
}) {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(
    selectedIdFromUrl ?? null
  );
  const [fallbackItem, setFallbackItem] = useState<T | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [bulkStatus, setBulkStatus] = useState<string>("");
  const [bulkSaving, setBulkSaving] = useState(false);

  const showToast = useCallback((kind: "success" | "error", text: string) => {
    setToast({ id: Date.now(), kind, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const activeItem =
    items.find((item) => item.id === activeId) ??
    (fallbackItem && fallbackItem.id === activeId ? fallbackItem : null);

  useEffect(() => {
    if (!selectedIdFromUrl) return;
    const existsInPage = items.some((item) => item.id === selectedIdFromUrl);
    if (existsInPage) {
      return;
    }

    let cancelled = false;
    fetch(`${apiPath}?ids=${encodeURIComponent(selectedIdFromUrl)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { items?: T[] } | null) => {
        if (!cancelled && body?.items?.[0]) {
          setFallbackItem(body.items[0]);
          setActiveId(selectedIdFromUrl);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [selectedIdFromUrl, items, apiPath]);

  function openItem(item: T) {
    setFallbackItem(item);
    setActiveId(item.id);
  }

  function closeItem() {
    setActiveId(null);
    setFallbackItem(null);
  }

  function navigateWithParams(next: URLSearchParams) {
    const clean = new URLSearchParams();
    for (const [k, v] of next.entries()) {
      if (v.trim() !== "") {
        clean.set(k, v.trim());
      }
    }
    const qs = clean.toString();
    setSelectedIds([]);
    router.push(qs ? `${basePath}?${qs}` : basePath);
  }

  function updateFilters(
    currentParams: Record<string, string>,
    patch: Record<string, string>
  ) {
    const next = new URLSearchParams();
    for (const [k, v] of Object.entries(currentParams)) {
      if (v) next.set(k, v);
    }
    for (const [k, v] of Object.entries(patch)) {
      if (v) {
        next.set(k, v);
      } else {
        next.delete(k);
      }
    }
    if (!("page" in patch)) {
      next.set("page", "1");
    }
    next.delete("selected");
    navigateWithParams(next);
  }

  function toggleRow(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function toggleAllOnPage() {
    const pageIds = items.map((item) => item.id);
    const allSelected =
      pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));
    setSelectedIds(allSelected ? [] : pageIds);
  }

  async function patchRecord(
    id: string,
    payload: { status?: string; notes?: string | null },
    successText: string
  ) {
    try {
      const res = await fetch(`${apiPath}/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string }
        | null;
      if (!res.ok || !body?.success) {
        showToast("error", body?.error ?? "Unable to save changes.");
        return;
      }
      if (fallbackItem && fallbackItem.id === id) {
        setFallbackItem({ ...fallbackItem, ...payload } as T);
      }
      showToast("success", successText);
      router.refresh();
    } catch {
      showToast("error", "Unable to save changes.");
    }
  }

  async function deleteRecord(id: string) {
    try {
      const res = await fetch(`${apiPath}/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const body = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string }
        | null;
      if (!res.ok || !body?.success) {
        showToast("error", body?.error ?? "Unable to delete record.");
        return;
      }
      setSelectedIds((prev) => prev.filter((item) => item !== id));
      closeItem();
      showToast("success", "Record deleted.");
      router.refresh();
    } catch {
      showToast("error", "Unable to delete record.");
    }
  }

  async function applyBulkStatus(defaultLabel: string = "records") {
    if (!bulkStatus || selectedIds.length === 0) return;
    setBulkSaving(true);
    try {
      const res = await fetch(`${apiPath}/bulk`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds, status: bulkStatus }),
      });
      const body = (await res.json().catch(() => null)) as
        | { success?: boolean; updatedCount?: number; error?: string }
        | null;
      if (!res.ok || !body?.success) {
        showToast("error", body?.error ?? "Bulk update failed.");
        return;
      }
      showToast(
        "success",
        `Updated ${body.updatedCount ?? selectedIds.length} ${defaultLabel}.`
      );
      setSelectedIds([]);
      setBulkStatus("");
      router.refresh();
    } catch {
      showToast("error", "Bulk update failed.");
    } finally {
      setBulkSaving(false);
    }
  }

  function buildExportHref(
    currentParams: Record<string, string>,
    onlySelected: boolean = false
  ): string {
    const qs = new URLSearchParams();
    if (onlySelected && selectedIds.length > 0) {
      qs.set("ids", selectedIds.join(","));
    } else {
      for (const [k, v] of Object.entries(currentParams)) {
        if (!v || k === "page" || k === "pageSize" || k === "selected") {
          continue;
        }
        qs.set(k, v);
      }
    }
    const str = qs.toString();
    return str ? `${apiPath}/export?${str}` : `${apiPath}/export`;
  }

  return {
    selectedIds,
    setSelectedIds,
    activeItem,
    openItem,
    closeItem,
    toast,
    setToast,
    bulkStatus,
    setBulkStatus,
    bulkSaving,
    updateFilters,
    toggleRow,
    toggleAllOnPage,
    patchRecord,
    deleteRecord,
    applyBulkStatus,
    buildExportHref,
  };
}
