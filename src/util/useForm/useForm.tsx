import { useState } from "react";

export const useForm = <T extends Record<string, unknown>>(initialValue: T) => {
  const [form, setForm] = useState(initialValue);

  const ubah = (field: keyof T, value: T[keyof T]) => {
    setForm({ ...form, [field]: value });
  };

  const reset = () => {
    setForm(initialValue);
  };

  return [form, ubah, reset] as const;
};
