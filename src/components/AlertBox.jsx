export default function AlertBox({ type = "info", children }) {
    const baseClass =
        "px-4 py-3 rounded-2xl mb-6 shadow-lg border text-sm"

    const styles = {
        success: "bg-hijau-muda/40 border-hijau text-hijau-tua",
        error: "bg-hijau-tua/10 border-hijau-tua/30 text-hijau-tua",
        info: "bg-hijau/15 border-hijau/30 text-hijau",
    }

    return (
        <div className={`${baseClass} ${styles[type] || styles.info}`}>
            {children}
        </div>
    )
}
