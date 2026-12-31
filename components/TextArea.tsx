"use client";

import { useEffect } from "react";

type TextAreaProps = {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
};

export function TextArea({value, onChange, placeholder}: TextAreaProps) {
   

    return (
        <textarea
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
        />
    );
}
