export default function TaskListSkeleton() {
    return (
        <div
            className="
                flex h-[500px] w-80 shrink-0 flex-col
                overflow-hidden rounded-2xl
                border border-border bg-white shadow-sm
            "
            aria-label="Loading task list"
            role="status"
        >
            <div className="border-b border-border p-5">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="h-4 w-4 animate-pulse rounded-full bg-slate-200" />
                            <div className="h-5 w-36 animate-pulse rounded-md bg-slate-200" />
                            <div className="h-5 w-10 animate-pulse rounded-full bg-slate-200" />
                        </div>

                        <div className="h-3 w-20 animate-pulse rounded bg-slate-200" />
                    </div>

                    <div className="flex gap-2">
                        <div className="h-9 w-9 animate-pulse rounded-lg bg-slate-200" />
                        <div className="h-9 w-9 animate-pulse rounded-lg bg-slate-200" />
                    </div>
                </div>
            </div>

            <div className="flex-1 space-y-3 overflow-hidden p-3">
                {Array.from({ length: 3 }).map((_, index) => (
                    <div
                        key={index}
                        className="rounded-xl border border-border bg-white p-4"
                    >
                        <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
                        <div className="mt-3 h-3 w-full animate-pulse rounded bg-slate-100" />
                        <div className="mt-2 h-3 w-2/3 animate-pulse rounded bg-slate-100" />

                        <div className="mt-5 flex items-center justify-between">
                            <div className="h-5 w-16 animate-pulse rounded-full bg-slate-100" />
                            <div className="h-7 w-7 animate-pulse rounded-full bg-slate-100" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="border-t border-border p-4">
                <div className="h-10 w-full animate-pulse rounded-lg bg-slate-100" />
            </div>

            <span className="sr-only">Loading task lists...</span>
        </div>
    );
}
