export default function WorkspaceSkeleton() {
    return (
        <div
            aria-hidden="true"
            className="animate-pulse rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
        >
            <div className="flex items-start gap-3">
                <div className="h-11 w-11 shrink-0 rounded-xl bg-gray-200" />

                <div className="flex-1 space-y-2 pt-1">
                    <div className="h-5 w-3/4 rounded bg-gray-200" />
                    <div className="h-3 w-1/2 rounded bg-gray-100" />
                </div>
            </div>

            <div className="mt-6 space-y-2">
                <div className="h-3 w-full rounded bg-gray-100" />
                <div className="h-3 w-5/6 rounded bg-gray-100" />
                <div className="h-3 w-2/3 rounded bg-gray-100" />
            </div>

            <div className="mt-6 border-t border-gray-100 pt-4">
                <div className="h-3 w-1/2 rounded bg-gray-100" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="col-span-2 h-10 rounded-lg bg-gray-200" />
                <div className="h-10 rounded-lg bg-gray-100" />
                <div className="h-10 rounded-lg bg-gray-100" />
            </div>
        </div>
    );
}
