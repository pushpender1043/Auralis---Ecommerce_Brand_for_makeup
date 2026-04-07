import React from "react";

interface FormInputProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  maxLength?: number;
  disabled?: boolean;
  error?: string;
}

const FormInput: React.FC<FormInputProps> = ({
  label, name, value, onChange, placeholder, type = "text",
  className = "", maxLength, disabled = false, error,
}) => (
  <div className={className}>
    <label className="font-body text-[10px] tracking-wider uppercase text-muted-foreground mb-1.5 block">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      maxLength={maxLength}
      disabled={disabled}
      autoComplete="off"
      spellCheck={false}
      style={{ WebkitAppearance: "none", fontSize: "16px" }}
      className={`w-full px-4 py-3.5 rounded-xl border font-body text-sm leading-normal text-foreground bg-background placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all disabled:bg-muted/30 disabled:text-muted-foreground ${
        error ? "border-destructive ring-1 ring-destructive/30" : "border-border/30"
      }`}
    />
    {error && <p className="font-body text-xs text-destructive mt-1">{error}</p>}
  </div>
);

export default FormInput;
