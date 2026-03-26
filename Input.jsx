import { forwardRef } from 'react'

export const Input = forwardRef(({
  label, error, helperText, className = '', containerClassName = '', labelClassName = '', ...props
}, ref) => (
  <div className={`w-full ${containerClassName}`}>
    {label && (
      <label className={`block text-sm font-medium text-gray-700 mb-1 ${labelClassName}`}>
        {label}
        {props.required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    <input
      ref={ref}
      className={`w-full px-4 py-2.5 rounded-lg border bg-white text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed ${error ? 'border-red-300' : 'border-gray-300'} ${className}`}
      {...props}
    />
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    {helperText && !error && <p className="mt-1 text-sm text-gray-500">{helperText}</p>}
  </div>
))
Input.displayName = 'Input'
