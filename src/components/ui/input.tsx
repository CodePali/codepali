type FieldProps = {
  label: string;
  name: string;
  error?: string;
};

const controlClass =
  "mt-2 block w-full rounded-xl border border-ink/50 bg-white px-4 py-3 text-base text-ink focus:border-brand focus:outline-2 focus:outline-brand aria-invalid:border-red-700";

function controlProps({ name, error }: Omit<FieldProps, "label">) {
  return {
    id: name,
    name,
    className: controlClass,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : undefined,
  };
}

function Field({
  label,
  name,
  error,
  children,
}: FieldProps & { children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({
  label,
  name,
  error,
  ...props
}: FieldProps & Omit<React.ComponentProps<"input">, "id" | "className">) {
  return (
    <Field label={label} name={name} error={error}>
      <input {...props} {...controlProps({ name, error })} />
    </Field>
  );
}

export function Textarea({
  label,
  name,
  error,
  ...props
}: FieldProps & Omit<React.ComponentProps<"textarea">, "id" | "className">) {
  return (
    <Field label={label} name={name} error={error}>
      <textarea {...props} {...controlProps({ name, error })} />
    </Field>
  );
}
