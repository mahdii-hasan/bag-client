const Skeleton = ({ count = 1, height = "h-10", width = "w-full", className = "" }) => {
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`skeleton ${height} ${width} ${className}`}
        />
      ))}
    </div>
  );
};

export default Skeleton;