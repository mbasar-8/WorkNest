export default function ProjectSkeleton() {
    return (
        <div
            className="animate-pulse rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
            aria-hidden="true"
        >
            <div className="flex items-start justify-between gap-3">
                <div className="flex flex-1 items-center gap-3">
                    <div className="h-11 w-1.5 rounded-full bg-gray-200" />

                    <div className="flex-1 space-y-2">
                        <div className="h-4 w-2/3 rounded bg-gray-200" />
                        <div className="h-3 w-1/3 rounded bg-gray-100" />
                    </div>
                </div>

                <div className="h-6 w-16 rounded-full bg-gray-200" />
            </div>

            <div className="mt-6 space-y-2">
                <div className="h-3 w-full rounded bg-gray-100" />
                <div className="h-3 w-5/6 rounded bg-gray-100" />
                <div className="h-3 w-2/3 rounded bg-gray-100" />
            </div>

            <div className="mt-5 space-y-2 rounded-xl bg-gray-50 p-3">
                <div className="h-3 w-1/2 rounded bg-gray-200" />
                <div className="h-3 w-2/5 rounded bg-gray-200" />
            </div>

            <div className="mt-5 flex justify-end gap-2 border-t border-gray-100 pt-5">
                <div className="h-9 w-24 rounded-lg bg-gray-200" />
                <div className="h-9 w-16 rounded-lg bg-gray-100" />
                <div className="h-9 w-20 rounded-lg bg-gray-100" />
            </div>
        </div>
    );
}
