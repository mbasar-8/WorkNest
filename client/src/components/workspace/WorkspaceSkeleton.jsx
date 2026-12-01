export default function WorkspaceSkeleton() {
    return (
        <div className="animate-pulse rounded-xl border border-gray-200 bg-white p-6">
            <div className="h-6 w-2/3 rounded bg-gray-200"></div>

            <div className="mt-3 h-4 w-1/2 rounded bg-gray-200"></div>

            <div className="mt-8 h-4 w-1/3 rounded bg-gray-200"></div>

            <div className="mt-8 flex justify-end gap-2">
                <div className="h-9 w-20 rounded bg-gray-200"></div>
                <div className="h-9 w-20 rounded bg-gray-200"></div>
            </div>
        </div>
    );
}
