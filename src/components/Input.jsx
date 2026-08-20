import React, { useId, useState } from "react";

const Input = React.forwardRef(function Input(
  {
    label,
    type = "text",
    className = "",
    error = "",
    showPasswordToggle = false,
    ...props
  },
  ref
) {

  const id = useId();
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPasswordToggle ? (showPassword ? "text" : "password") : type;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={id} className="block text-sm font-medium text-slate-700"
          >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={id}
          ref={ref}
          type={inputType}
          className={`w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 shadow-sm transition-all 
            duration-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-100
            ${error ? "border-red-500 focus:ring-red-100 focus:border-red-500" : ""}
            ${className}
          `}
          {...props}
        />

        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 right-3 flex items-center text-slate-500 transition-colors duration-150 hover:text-slate-900"
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <path d="M17.94 17.94A10.03 10.03 0 0 1 12 20c-5.33 0-9.8-3.28-11.48-8C2.2 7.28 6.67 4 12 4c2.24 0 4.31.72 6.02 1.94" />
                <path d="M1 1l22 22" />
                <path d="M9.53 9.53A3 3 0 0 0 14.47 14.47" />
                <path d="M12 18a6 6 0 0 0 6-6" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;