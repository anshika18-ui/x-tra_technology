"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { company, enquiryEndpoint, topicGroups } from "@/data/site";
import { useEnquiry } from "./EnquiryProvider";
import { compose, limits, validate, type Errors, type Fields } from "./enquiry";

type Status =
  | { kind: "idle" | "sending" | "sent" | "failed" }
  | {
      kind: "drafted" | "copied" | "copy-failed";
      mailto: string;
      text: string;
    };

const canSend = enquiryEndpoint !== "";
const order = ["name", "phone", "email", "message"] as const;

export function EnquiryForm() {
  const { topic, topicIsSuggested, changeTopic } = useEnquiry();
  const [fields, setFields] = useState<Fields>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const form = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);

  const set = (name: keyof Fields) => (value: string) => {
    const next = { ...fields, [name]: value };
    setFields(next);
    setStatus({ kind: "idle" });
    // Once an error is showing, clear it as soon as it is fixed.
    if (Object.keys(errors).length) {
      const fresh = validate(next);
      setErrors(
        Object.fromEntries(
          Object.entries(errors)
            .map(([key]) => [key, fresh[key as keyof Errors]])
            .filter(([, text]) => text)
        )
      );
    }
  };

  function check() {
    const found = validate(fields);
    setErrors(found);
    const first = order.find((name) => found[name]);
    if (first) {
      setStatus({ kind: "idle" });
      form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
    }
    return !first;
  }

  function openDraft() {
    const draft = compose(fields, topic);
    setStatus({ kind: "drafted", ...draft });
    window.location.href = draft.mailto;
  }

  async function copy() {
    if (!check()) return;
    const draft = compose(fields, topic);
    try {
      await navigator.clipboard.writeText(draft.text);
      setStatus({ kind: "copied", ...draft });
    } catch {
      setStatus({ kind: "copy-failed", ...draft });
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "sending" || !check()) return;
    if (!canSend) return openDraft();

    const website = new FormData(event.currentTarget).get("website");
    setStatus({ kind: "sending" });
    try {
      const response = await fetch(enquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          topic,
          website,
          elapsed: Date.now() - startedAt.current,
        }),
      });
      const result = await response.json();
      if (result.errors) {
        setErrors(result.errors);
        setStatus({ kind: "idle" });
        return;
      }
      // Only say it was sent once the server has handed the message over.
      setStatus({ kind: response.ok && result.ok ? "sent" : "failed" });
    } catch {
      setStatus({ kind: "failed" });
    }
  }

  return (
    <form
      id="enquiry"
      ref={form}
      noValidate
      tabIndex={-1}
      aria-labelledby="enquiry-title"
      onSubmit={submit}
      onFocus={() => {
        startedAt.current ||= Date.now();
      }}
      className="relative self-start rounded-md bg-white p-5 text-slate outline-none [scroll-margin-top:24px] sm:p-9"
    >
      <h3
        id="enquiry-title"
        className="text-[1.625rem] leading-tight font-bold tracking-[-0.025em]"
      >
        Request a quote
      </h3>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field
          id="topic"
          label="Topic"
          wide
          note={
            topicIsSuggested
              ? "Filled in from what you were looking at. Change it if you like."
              : undefined
          }
        >
          <span className="relative block">
            <select
              id="topic"
              name="topic"
              value={topic}
              onChange={(e) => {
                changeTopic(e.target.value);
                setStatus({ kind: "idle" });
              }}
              aria-describedby={topicIsSuggested ? "topic-note" : undefined}
              className="field appearance-none pr-11! font-semibold"
            >
              {topicGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <svg
              viewBox="0 0 20 20"
              width={20}
              height={20}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-deep"
            >
              <path d="M5 7.5l5 5 5-5" />
            </svg>
          </span>
        </Field>

        <Text
          id="name"
          label="Your name"
          wide
          autoComplete="name"
          value={fields.name}
          onChange={set("name")}
          error={errors.name}
        />

        <fieldset className="grid gap-x-4 gap-y-5 sm:col-span-2 sm:grid-cols-2">
          <legend className="mb-3 text-[0.9375rem]">
            How should we reach you? A phone number or an email is enough.
          </legend>
          <Text
            id="phone"
            label="Phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={set("phone")}
            error={errors.phone}
          />
          <Text
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={set("email")}
            error={errors.email}
          />
        </fieldset>

        <Field
          id="message"
          label="What do you need?"
          wide
          error={errors.message}
        >
          <textarea
            id="message"
            name="message"
            rows={4}
            maxLength={limits.message}
            required
            placeholder="For example, we need 12 laptops and a shared printer for our new office."
            value={fields.message}
            onChange={(e) => set("message")(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="field resize-y"
          />
        </Field>

        {/* Left empty by people, filled in by many spam bots. */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="website">Leave this empty</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {canSend ? (
          <button
            type="submit"
            className="btn btn-primary max-sm:w-full"
            aria-disabled={status.kind === "sending"}
          >
            {status.kind === "sending" ? "Sending…" : "Send enquiry"}
          </button>
        ) : (
          <>
            <button type="submit" className="btn btn-primary max-sm:w-full">
              Open email draft
            </button>
            <button
              type="button"
              onClick={copy}
              className="btn btn-line max-sm:w-full"
            >
              Copy enquiry
            </button>
          </>
        )}
      </div>

      <div role="status" className="text-base text-ink">
        <StatusMessage status={status} onDraft={openDraft} />
      </div>

      <p className="mt-5 text-[0.9375rem] leading-normal">
        {canSend
          ? "We use these details only to reply to your enquiry."
          : "This opens your own email app with everything filled in. You press send there. We use your details only to reply."}
      </p>
    </form>
  );
}

function StatusMessage({
  status,
  onDraft,
}: {
  status: Status;
  onDraft: () => void;
}) {
  const box = "mt-5 border-l-4 border-blue bg-pale px-4 py-3";
  switch (status.kind) {
    case "drafted":
      return (
        <p className={box}>
          Your draft is ready, but not sent yet. Press send in your email app.
          If nothing opened,{" "}
          <a className="link" href={status.mailto}>
            open the draft again
          </a>{" "}
          or use Copy enquiry.
        </p>
      );
    case "copied":
      return (
        <p className={box}>
          Copied, but not sent yet. Paste it into an email to{" "}
          <strong>{company.email}</strong>.
        </p>
      );
    case "copy-failed":
      return (
        <div className={box}>
          <label htmlFor="copy-text">
            Your browser blocked copying. Select this text and email it to{" "}
            <strong>{company.email}</strong>.
          </label>
          <textarea
            id="copy-text"
            readOnly
            rows={7}
            value={status.text}
            className="field mt-3"
            onFocus={(e) => e.target.select()}
          />
        </div>
      );
    case "sent":
      return <p className={box}>Thank you. Your enquiry has been sent.</p>;
    case "failed":
      return (
        <p className={box}>
          Your enquiry was not sent. Everything you typed is still here. You can
          try again,{" "}
          <button type="button" className="link" onClick={onDraft}>
            open it as an email
          </button>{" "}
          or call{" "}
          <a className="link" href={company.phone.href}>
            {company.phone.display}
          </a>
          .
        </p>
      );
    default:
      return null;
  }
}

function Field({
  id,
  label,
  error,
  note,
  wide,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  note?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="mb-1.5 block font-bold text-ink">
        {label}
      </label>
      {children}
      {note && (
        <p id={`${id}-note`} className="mt-1.5 text-[0.9375rem] leading-normal">
          {note}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-[0.9375rem] leading-normal font-semibold text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function Text({
  id,
  label,
  value,
  onChange,
  error,
  wide,
  type = "text",
  autoComplete,
}: {
  id: "name" | "phone" | "email";
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  wide?: boolean;
  type?: string;
  autoComplete: string;
}) {
  return (
    <Field id={id} label={label} error={error} wide={wide}>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        maxLength={limits[id]}
        required={id === "name"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field"
      />
    </Field>
  );
}
