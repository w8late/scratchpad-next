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
        <>
        <TextArea value={text} onChange={setText} placeholder="Enter text here..." />
        <Button label="Show text" onClick={() => alert(text)} />
        </>
    );
}