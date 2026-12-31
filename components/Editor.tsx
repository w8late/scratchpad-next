"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { TextArea } from "@/components/TextArea";


export function Editor() {
    const [text, setText] = useState("");
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        setText(localStorage.getItem("editorText") ?? "");
        setLoaded(true);
    }, []);

    useEffect(() => {
        if (loaded) {
            localStorage.setItem("editorText", text);
        }
    }, [text, loaded]);

    return (
        <div className="relative h-full w-full">
            <TextArea value={text} onChange={setText} placeholder="Enter text here..." />
            <div className="absolute bottom-4 right-4">
                <Button label="Clear" onClick={() => setText("")} />
            </div>
        </div>
    );
}