export default function StatCard({
    title,
    value,
    icon: Icon,
    description,
    iconBg = "bg-brand-50",
    iconColor = "text-brand-600",
}) {
    const formattedValue =
        typeof value === "number"
            ? new Intl.NumberFormat().format(value)
            : value ?? 0;

    return (
        <article className="group rounded-xl border border-border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6">
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-text-secondary">
                        {title}
                    </p>

                    <p className="mt-3 text-3xl font-bold tracking-tight text-text-primary">
                        {formattedValue}
                    </p>
                </div>

                {Icon && (
                    <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
                    >
                        <Icon
                            size={21}
                            strokeWidth={2}
                            className={iconColor}
                            aria-hidden="true"
                        />
                    </div>
                )}
            </div>

            {description && (
                <p className="mt-4 text-xs font-medium text-text-secondary">
                    {description}
                </p>
            )}
        </article>
    );
}
