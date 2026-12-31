"use client";

type ButtonProps = {
    label: string,
    onClick?: () => void,
  
}

export function Button({label, onClick }: ButtonProps) {
    return (
        <button onClick={onClick} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            {label}
        </button>
    );
} 
