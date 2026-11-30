export default function StatCard({
    title,
    value,
    icon: Icon,
    description,
    iconBg = "bg-indigo-100",
    iconColor = "text-indigo-600",
}) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">
                        {title}
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-gray-900">
                        {value}
                    </h2>

                    {description && (
                        <p className="mt-2 text-sm text-gray-500">
                            {description}
                        </p>
                    )}
                </div>

                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg}`}
                >
                    {Icon && (
                        <Icon
                            size={22}
                            className={iconColor}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
