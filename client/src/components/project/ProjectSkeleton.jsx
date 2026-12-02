export default function ProjectSkeleton() {
    return (
        <div className="animate-pulse rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-start justify-between">
                <div className="flex flex-1 items-center gap-3">
                    <div className="h-10 w-2 rounded-full bg-gray-200" />

                    <div className="flex-1 space-y-2">
                        <div className="h-5 w-2/3 rounded bg-gray-200" />
                        <div className="h-3 w-1/3 rounded bg-gray-100" />
                    </div>
                </div>

                <div className="h-6 w-16 rounded-full bg-gray-200" />
            </div>

            <div className="mb-5 space-y-2">
                <div className="h-3 w-full rounded bg-gray-100" />
                <div className="h-3 w-4/5 rounded bg-gray-100" />
            </div>

            <div className="mb-5 space-y-2">
                <div className="h-3 w-1/2 rounded bg-gray-100" />
                <div className="h-3 w-1/3 rounded bg-gray-100" />
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                <div className="h-9 w-20 rounded-lg bg-gray-200" />
                <div className="h-9 w-24 rounded-lg bg-gray-200" />
            </div>
        </div>
    );
}
