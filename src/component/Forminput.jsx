import React, { useState, useEffect } from 'react';

const FormInput = ({
  type,
  name,
  label,
  placeholder,
  options = [],
  onValueChange,
  error
}) => {
  const [value, setValue] = useState(type === 'checkbox-group' ? [] : type === 'checkbox' ? false : '');

  useEffect(() => {
    onValueChange(name, value);
  }, [value]);

  const handleChange = (e) => {
    const { type, checked, value: inputValue, files } = e.target;

    if (type === 'file') {
      setValue(files[0] || null);
    } else if (type === 'checkbox') {
      setValue(checked);
    } else {
      setValue(inputValue);
    }
  };

  return (
    <div className="mb-4">

      {/* Render label only if NOT checkbox */}
      {type !== 'checkbox' && <label className="block font-semibold mb-1">{label}</label>}

      {type === 'text' || type === 'email' || type === 'password' || type === 'date' ? (
        <input
          type={type}
          name={name}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="border p-2 w-full"
        />
      ) : type === 'textarea' ? (
        <textarea
          name={name}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="border p-2 w-full"
        />
      ) : type === 'select' ? (
        <select
          name={name}
          value={value}
          onChange={handleChange}
          className="border p-2 w-full"
        >
          <option value="">Select {label}</option>
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      ) : type === 'radio' ? (
        <div className="options-group">
          {options.map(opt => (
            <label key={opt.value}>
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={value === opt.value}
                onChange={handleChange}
                className="mr-1"
              />
              {opt.label}
            </label>
          ))}
        </div>
      ) : type === 'checkbox' ? (
        <label>
          <input
            type="checkbox"
            name={name}
            checked={value}
            onChange={handleChange}
            className="mr-1"
          />
          {label}
        </label>
      ) : type === 'checkbox-group' ? (
        <div className="options-group">
          {options.map(opt => (
            <label key={opt.value}>
              <input
                type="checkbox"
                name={name}
                value={opt.value}
                checked={value.includes(opt.value)}
                onChange={(e) => {
                  let newValue = [...value];
                  if (e.target.checked) {
                    newValue.push(opt.value);
                  } else {
                    newValue = newValue.filter(v => v !== opt.value);
                  }
                  setValue(newValue);
                }}
                className="mr-1"
              />
              {opt.label}
            </label>
          ))}
        </div>
      ) : type === 'file' ? (
        <input
          type="file"
          name={name}
          onChange={handleChange}
          className="border p-2 w-full"
        />
      ) : null}

      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default FormInput;
