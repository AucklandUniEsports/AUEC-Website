"use client";
import { useLayoutEffect, useState } from "react";
import { Content } from "./content/Content";
import { Entry } from "./entry/Entry";

export function MerchClient() {
    const [showContent, setShowContent] = useState(false);

    // Next keeps visited pages mounted but hidden; reopen on the entry screen.
    useLayoutEffect(() => () => setShowContent(false), []);

    return (
        <>
            {showContent ? (
                <Content />
            ) : (
                <Entry onEnter={() => setShowContent(true)} />
            )}
        </>
    );
}
