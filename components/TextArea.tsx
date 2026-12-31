"use client";

type TextAreaProps = {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
};

export function TextArea({value, onChange, placeholder}: TextAreaProps) {
    return (
        <textarea
            className="block h-full w-full resize-none border-0 p-4 focus:outline-none focus:ring-0"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
        />
    );
}
