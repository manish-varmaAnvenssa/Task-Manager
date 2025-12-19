import { useState, type ChangeEvent, type FormEvent } from "react";

interface TaskInputProps {
  onAddTask: (text: string) => void;
}

export default function TaskInput(
  { onAddTask }: TaskInputProps
) {
  const [value, setValue] = useState<string>("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setValue(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!value.trim()) return;
    onAddTask(value.trim());
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={value} onChange={handleChange} />
      <button disabled={!value.trim()}>Add</button>
    </form>
  );
}
