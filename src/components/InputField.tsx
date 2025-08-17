import React, { useState } from "react";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  showClear?: boolean;
  type?: "text" | "password";
}

const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  showClear = false,
  type = "text",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const baseStyle =
    "border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full";

  const sizeStyle =
    size === "sm" ? "text-sm py-1" : size === "lg" ? "text-lg py-3" : "text-base py-2";

  const variantStyle =
    variant === "filled"
      ? "bg-gray-100 border-gray-300"
      : variant === "ghost"
      ? "border-transparent bg-transparent"
      : "border-gray-300 bg-white";

  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className="mb-4">
      {label && <label className="block mb-1 font-medium">{label}</label>}
      <div className="relative">
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid}
          aria-label={label || placeholder}
          className={`${baseStyle} ${sizeStyle} ${variantStyle} ${
            invalid ? "border-red-500" : ""
          }`}
        />
        {showClear && value && (
          <button
            type="button"
            onClick={() => onChange && onChange({ target: { value: "" } } as any)}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-700"
          >
            ✕
          </button>
        )}
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-700"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>
      {helperText && !invalid && <p className="text-gray-500 text-sm">{helperText}</p>}
      {invalid && errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
    </div>
  );
};

export default InputField;
