export default function TaskListSkeleton() {
    return (
        <div className="flex h-[500px] w-80 flex-shrink-0 flex-col rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 p-5">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="h-4 w-4 animate-pulse rounded-full bg-gray-200" />

                            <div className="h-5 w-36 animate-pulse rounded bg-gray-200" />

                            <div className="h-5 w-10 animate-pulse rounded-full bg-gray-200" />
                        </div>

                        <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
                    </div>

                    <div className="flex gap-2">
                        <div className="h-9 w-9 animate-pulse rounded-lg bg-gray-200" />
                        <div className="h-9 w-9 animate-pulse rounded-lg bg-gray-200" />
                    </div>
                </div>
            </div>

            <div className="flex-1 space-y-3 p-4">
                {Array.from({ length: 3 }).map((_, index) => (
                    <div
                        key={index}
                        className="rounded-xl border border-gray-100 p-4"
                    >
                        <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />

                        <div className="mt-3 h-3 w-full animate-pulse rounded bg-gray-200" />

                        <div className="mt-2 h-3 w-2/3 animate-pulse rounded bg-gray-200" />
                    </div>
                ))}
            </div>

            <div className="border-t border-gray-200 p-4">
                <div className="h-11 w-full animate-pulse rounded-xl bg-gray-200" />
            </div>
        </div>
    );
}
