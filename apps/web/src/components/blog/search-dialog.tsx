"use client"

import { useState, useMemo, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Search, X } from "lucide-react"
import Fuse from "fuse.js"
import { searchData } from "@/lib/blog/search"
import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"

export function SearchDialog({ className }: { className?: string }) {
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const fuse = useMemo(
    () =>
      new Fuse(searchData, {
        keys: [
          { name: "title", weight: 2 },
          { name: "description", weight: 1 },
        ],
        threshold: 0.3,
        includeScore: true,
        minMatchCharLength: 2,
      }),
    []
  )

  const results = useMemo(() => {
    if (!query.trim()) return []
    return fuse.search(query).slice(0, 8)
  }, [query, fuse])

  useEffect(() => {
    // Reset selection when results change (e.g., new search query)
    // This is intentional - we want to clear selection on new results
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedIndex(-1)
  }, [results])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === "Escape") {
        setIsOpen(false)
        setQuery("")
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
    }
  }, [isOpen])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((i) => Math.max(i - 1, -1))
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault()
      router.push(results[selectedIndex]!.item.url)
      setIsOpen(false)
      setQuery("")
    }
  }

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        onClick={() => setIsOpen(true)}
        className={cn(
          "h-11 justify-start gap-2.5 rounded-none border-border/60 bg-background px-4 text-muted-foreground shadow-none hover:bg-muted/40 hover:text-foreground",
          className,
        )}
      >
        <Search className="size-4" />
        <span className="flex-1 text-left sm:min-w-40">Search articles...</span>
        <kbd className="hidden items-center gap-0.5 border border-border/60 bg-muted px-1.5 py-0.5 font-sans text-[11px] font-medium text-muted-foreground sm:inline-flex">
          ⌘K
        </kbd>
      </Button>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]">
      <div
        className="animate-in fade-in-0 absolute inset-0 bg-black/70 backdrop-blur-md duration-150"
        onClick={() => { setIsOpen(false); setQuery("") }}
      />
      <div className="animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 relative z-10 w-full max-w-xl overflow-hidden border border-border/50 bg-background shadow-2xl duration-150">
        <div className="flex items-center gap-3 border-b border-border/50 px-5 py-4">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <Input
            ref={inputRef}
            type="text"
            placeholder="Search articles and releases..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 border-0 bg-transparent p-0 text-base shadow-none outline-none placeholder:text-muted-foreground focus-visible:ring-0"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => { setIsOpen(false); setQuery("") }}
            className="size-7 rounded-none text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </Button>
        </div>

        {query.trim() ? (
          <ul className="max-h-96 overflow-y-auto p-2">
            {results.length === 0 ? (
              <li className="px-4 py-10 text-center text-sm text-muted-foreground">
                No results for &ldquo;{query}&rdquo;
              </li>
            ) : (
              results.map((result, i) => (
                <li key={result.item.url}>
                  <button
                    type="button"
                    onClick={() => {
                      router.push(result.item.url)
                      setIsOpen(false)
                      setQuery("")
                    }}
                    onMouseEnter={() => setSelectedIndex(i)}
                    className={cn(
                      "group flex w-full items-center gap-3 px-3 py-3 text-left transition-colors",
                      selectedIndex === i ? "bg-muted" : "hover:bg-muted/60",
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide",
                            result.item.type === "post"
                              ? "bg-primary/10 text-primary"
                              : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                          )}
                        >
                          {result.item.type}
                        </span>
                        <span className="truncate font-serif text-base">
                          {result.item.title}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                        {result.item.description}
                      </p>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                </li>
              ))
            )}
          </ul>
        ) : (
          <div className="px-5 py-10 text-center text-sm text-muted-foreground">
            Start typing to search posts and releases
          </div>
        )}

        <div className="flex items-center gap-4 border-t border-border/50 bg-muted/30 px-5 py-2.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <kbd className="border border-border/60 bg-background px-1.5 py-0.5 font-sans">↑↓</kbd>
            Navigate
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="border border-border/60 bg-background px-1.5 py-0.5 font-sans">↵</kbd>
            Select
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="border border-border/60 bg-background px-1.5 py-0.5 font-sans">esc</kbd>
            Close
          </span>
        </div>
      </div>
    </div>
  )
}
