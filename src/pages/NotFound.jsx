function NotFound({ code, message, image }) {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center px-4">
      
      {/* IMAGE */}
      {image && (
        <img src={image} alt="error" className="w-64 mb-6" />
      )}

      {/* CODE */}
      <h1 className="text-6xl font-bold text-gray-800">
        {code}
      </h1>

      {/* MESSAGE */}
      <p className="text-gray-500 mt-3 text-lg">
        {message}
      </p>

      {/* BUTTON */}
      <a
        href="/"
        className="mt-6 bg-black text-white px-5 py-2 rounded-lg"
      >
        Back to Home
      </a>
    </div>
  );
}

export default NotFound;