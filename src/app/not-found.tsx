function NotFound() {
  return (
    <div className="flex items-center justify-center">
      <div className="p-10 min-w-80 shadow-sm rounded bg-gray-900 text-center">
        <span className="text-red-500 text-xl">
          Error: 404 Not Found
        </span>
      </div>
    </div>
  );
}

export default NotFound;
