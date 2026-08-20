
function Logo({ src = "/newlogo.avif", alt = "ProBlog", width = "56px", showText = true }) {
    
  return (
    <div className="flex items-center gap-3">
      {src ? (
        <img
          src={src}
          alt={alt}
          style={{ width }}
          className="h-auto rounded-full border border-slate-200 bg-white p-1 shadow-sm object-contain"
        />
      ) : (
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white" style={{ width }}>
          {alt[0]}
        </div>
      )}
      {showText && (
        <span className="hidden text-2xl font-black tracking-tight text-slate-900 sm:inline">
          {alt}
        </span>
      )}
    </div>
  );
}

export default Logo;