import { Link } from "react-router-dom";

export default function PageHeader({ title, subtitle, breadcrumb = [], children }) {
  const crumbs = Array.isArray(breadcrumb)
    ? breadcrumb
    : breadcrumb
    ? [breadcrumb]
    : ["Dashboard"];

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2 text-xs font-medium text-hijau-tua/45 mb-1">
          {crumbs.map((item, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <span key={index} className="flex items-center gap-2">
                {index === 0 && !isLast ? (
                  <Link to="/" className="hover:text-hijau transition">
                    {item}
                  </Link>
                ) : (
                  <span className={isLast ? "text-hijau font-semibold" : ""}>
                    {item}
                  </span>
                )}
                {!isLast && <span>/</span>}
              </span>
            );
          })}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-hijau-tua tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-sm text-hijau-tua/60">{subtitle}</p>
        )}
      </div>

      {children && <div className="flex flex-wrap items-center gap-2.5">{children}</div>}
    </div>
  );
}
