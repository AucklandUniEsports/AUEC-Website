"use client";

import { useRef, useState } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import FormField from "./FormField";
import CategoryField from "./CategoryField";
import StandardButton from "../../_components/StandardButton";

type Status = "idle" | "sent" | "error";

// Puts submitted values back after a failed send, without overwriting anything
// the visitor has started typing in the meantime.
function restoreFields(form: HTMLFormElement, values: Record<string, string>) {
    for (const [name, value] of Object.entries(values)) {
        const field = form.elements.namedItem(name);
        if (!field || !value) continue;
        if (field instanceof RadioNodeList) {
            if (!field.value) field.value = value;
        } else if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement
        ) {
            if (!field.value) field.value = value;
        }
    }
}

const SEND_TIMEOUT_MS = 20_000;

export default function ContactForm() {
    const [status, setStatus] = useState<Status>("idle");
    const [statusMessage, setStatusMessage] = useState<string>("");
    const [turnstileToken, setTurnstileToken] = useState<string>("");
    const [pending, setPending] = useState(false);
    const inFlight = useRef(false);
    const turnstileRef = useRef<TurnstileInstance>(undefined);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (inFlight.current) return;
        const form = e.currentTarget;

        if (!turnstileToken) {
            setStatus("error");
            setStatusMessage("Please complete the verification check first.");
            return;
        }

        const values = Object.fromEntries(
            [...new FormData(form).entries()].filter(
                (entry): entry is [string, string] =>
                    typeof entry[1] === "string",
            ),
        );
        const payload = { ...values, turnstileToken };

        // Optimistic: report success and clear the form straight away,
        // then roll back below if the send fails.
        inFlight.current = true;
        setPending(true);
        setStatus("sent");
        setStatusMessage("Message sent! We'll get back to you soon.");
        form.reset();

        try {
            const response = await fetch("/api/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
                signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
            });
            if (!response.ok) throw new Error(`Send failed: ${response.status}`);
        } catch (error) {
            console.error(error);
            restoreFields(form, values);
            setStatus("error");
            setStatusMessage(
                "Message couldn't be sent, so we've kept what you wrote. Please try again.",
            );
        } finally {
            inFlight.current = false;
            setPending(false);
            setTurnstileToken("");
            turnstileRef.current?.reset();
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative flex flex-col gap-6">
            <input
                className="absolute -top-2499.75 -left-2499.75 opacity-0"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
            />

            <div className="grid gap-6 md:grid-cols-2">
                <FormField
                    label="Name"
                    id="name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                />
                <FormField
                    label="Email"
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                />
            </div>

            <CategoryField />

            <FormField
                label="Message"
                id="message"
                placeholder="What's on your mind?"
                multiline
                required
            />

            <div>
                <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
                    <Turnstile
                        ref={turnstileRef}
                        className="min-h-16.25"
                        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                        options={{ theme: "dark" }}
                        onSuccess={(token) => setTurnstileToken(token)}
                        onExpire={() => setTurnstileToken("")}
                    />

                    <StandardButton
                        title="Send Message."
                        color="lime"
                        type="submit"
                        disabled={pending}
                        className="ml-auto w-full! disabled:cursor-not-allowed! disabled:opacity-50 sm:w-fit!"
                    />
                </div>

                <p
                    className={`mt-4 empty:mt-0 sm:text-right ${status === "error" ? "text-[#df5f5f]" : "text-[#e2ff00]"}`}
                    role="status"
                    aria-live="polite"
                >
                    {statusMessage}
                </p>
            </div>
        </form>
    );
}
