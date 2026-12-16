"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { DomEvent } from "leaflet";
import { submitComment } from "../actions";

const initialState = { status: "idle", message: "" };

export default function CommentForm() {
  const controlRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(
    submitComment,
    initialState,
  );

  useEffect(() => {
    const control = controlRef.current;
    if (!control) return;

    DomEvent.disableClickPropagation(control);
    DomEvent.disableScrollPropagation(control);
  }, []);

  return (
    <div
      ref={controlRef}
      className="absolute bottom-2 right-2 z-[1000] flex flex-col items-end gap-2 sm:bottom-4 sm:right-4"
    >
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        className="rounded-xl border border-treasure-gold bg-forest-green px-3 py-2 text-sm font-semibold text-white shadow-lg sm:hidden"
      >
        {isOpen ? "Close test form" : "Test database"}
      </button>
      <section
        aria-label="Test database comment form"
        className={`${isOpen ? "block" : "hidden"} absolute bottom-12 right-0 max-h-[calc(100dvh-6rem)] w-[min(320px,calc(100vw-16px))] overflow-y-auto rounded-2xl border border-treasure-gold bg-parchment p-3 text-map-navy shadow-xl sm:static sm:block sm:max-h-none sm:w-[min(320px,calc(100vw-32px))] sm:overflow-visible sm:p-4`}
      >
        <h2 className="mb-1 font-rowdies text-lg text-forest-green">
          Test database
        </h2>
        <p className="mb-3 text-xs text-map-navy/75">
          Submit a comment to check that the database is connected.
        </p>
        <form action={formAction}>
          <label htmlFor="database-comment" className="mb-1 block text-sm">
            Comment
          </label>
          <textarea
            id="database-comment"
            name="comment"
            required
            maxLength={2000}
            rows={3}
            placeholder="Write a test comment..."
            className="w-full resize-y rounded-lg border border-mountain-grey/50 bg-white p-2 text-sm outline-none focus:border-forest-green focus:ring-2 focus:ring-forest-green/20"
          />
          <button
            type="submit"
            disabled={isPending}
            className="mt-2 w-full cursor-pointer rounded-lg bg-forest-green px-3 py-2 text-sm font-semibold text-white transition hover:bg-map-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-green disabled:cursor-wait disabled:opacity-60"
          >
            {isPending ? "Saving..." : "Save test comment"}
          </button>
        </form>
        {state.status !== "idle" && (
          <p
            role={state.status === "error" ? "alert" : "status"}
            className={`mt-3 text-sm ${
              state.status === "error" ? "text-danger" : "text-forest-green"
            }`}
          >
            {state.message}
          </p>
        )}
      </section>
    </div>
  );
}
