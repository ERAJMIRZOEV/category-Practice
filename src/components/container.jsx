export default function Container({
  children,
  maxWidth = "1024px",
  className = "",
}) {
  const widthClass = maxWidth === "640px" ? "max-w-[640px]" : "max-w-[1024px]";

  return (
    <div className={`mx-auto w-full ${widthClass} px-4 xl:px-0 ${className}`}>
      {children}
    </div>
  );
}