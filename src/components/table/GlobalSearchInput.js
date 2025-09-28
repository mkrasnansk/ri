"use client";

import { debounce } from "lodash-es";
import { useCallback, useEffect, useState } from "react";

function GlobalSearchInput({ value: initialValue, onChange, ...props }) {
  const [value, setValue] = useState(initialValue ?? "");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    onChange(value);
  }, []);

  const debouncedOnChange = useCallback(
    debounce((val) => {
      setLoading(false);
      onChange(val);
    }, 800),
    [onChange]
  );

  const handleOnChange = (val) => {
    setLoading(true);
    setValue(val);
    debouncedOnChange(val);
  };

  return (
    <div className="relative h-full w-full pe-4 ">
      <input
        type="text"
        name="search"
        id="search"
        autoComplete="off"
        {...props}
        className="block w-full h-full p-2 me-4 text-sm bg-transparent border rounded border-gray-100  placeholder:text-gray-600"
        value={value}
        onChange={(e) => handleOnChange(e.target.value)}
      />
    </div>
  );
}
export default GlobalSearchInput;
