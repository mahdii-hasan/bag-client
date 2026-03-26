const Skeleton = ({ count = 1, height = "h-10", width = "w-full", className = "",sectionClass="" }) => {
  return (
    <div className={`${sectionClass}`}>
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