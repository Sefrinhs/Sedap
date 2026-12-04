export default function LoadingSpinner({ text = "Loading..." }) {
    return (
        <div className="p-8 text-center text-hijau-tua/60">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-hijau mx-auto mb-2"></div>
            {text}
        </div>
    )
}