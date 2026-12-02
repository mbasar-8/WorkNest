export default function TaskListSkeleton() {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-4 w-4 animate-pulse rounded-full bg-gray-200" />

                    <div className="space-y-2">
                        <div className="h-5 w-40 animate-pulse rounded bg-gray-200" />
                        <div className="h-4 w-28 animate-pulse rounded bg-gray-200" />
                    </div>
                </div>

                <div className="flex gap-2">
                    <div className="h-9 w-9 animate-pulse rounded-lg bg-gray-200" />
                    <div className="h-9 w-9 animate-pulse rounded-lg bg-gray-200" />
                </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t pt-4">
                <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                <div className="h-4 w-16 animate-pulse rounded bg-gray-200" />
            </div>
        </div>
    );
}
