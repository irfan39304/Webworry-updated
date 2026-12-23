"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { packages } from "@/data/packages";
import { site, whatsappUrl } from "@/data/site";
import { Icon } from "./Icon";
import { QUOTE_EVENT, type QuoteRequest } from "./links";

const businessTypes = [
  "Restaurant, cafe or food",
  "Shop or online store",
  "Salon, barber or beauty",
  "Clinic or health",
  "Law, accounting or services",
  "Trades or freelance",
  "Startup",
  "Something else",
];

const required = {
  name: "your name",
  reach: "a phone number or email",
  type: "your type of business",
};
type Field = keyof typeof required;

const empty = {
  name: "",
  reach: "",
  type: "",
  package: "Not sure yet",
  message: "",
};

const joinWithAnd = (items: string[]) =>
  items.join(", ").replace(/, ([^,]*)$/, " and $1");

/**
 * Turns the answers into a ready-made message. Nothing is stored or sent by the
 * website: the visitor sends the message from their own WhatsApp or email.
 */
export function QuoteForm() {
  const [values, setValues] = useState(empty);
  const [missing, setMissing] = useState<Field[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const send = useRef<HTMLAnchorElement>(null);

  const change = (key: keyof typeof empty, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setMessage(null);
  };

  // Buttons elsewhere on the page can fill in a package or a first line.
  useEffect(() => {
    const onQuote = (event: Event) => {
      const { package: name, note } = (event as CustomEvent<QuoteRequest>)
        .detail;
      const plan = packages.find((item) => item.name === name);
      setValues((current) => ({
        ...current,
        package: plan ? `${plan.name}, ${plan.price}` : current.package,
        message: note && !current.message ? note : current.message,
      }));
      setMessage(null);
    };
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, []);

  useEffect(() => {
    if (message) send.current?.focus();
  }, [message]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const gaps = (Object.keys(required) as Field[]).filter(
      (key) => !values[key].trim(),
    );
    setMissing(gaps);
    if (gaps.length) {
      setMessage(null);
      form.current?.querySelector<HTMLElement>(`#quote-${gaps[0]}`)?.focus();
      return;
    }
    const lines = [
      "Hi Webworry, I'd like a quote.",
      `Name: ${values.name.trim()}`,
      `Reach me at: ${values.reach.trim()}`,
      `Business: ${values.type}`,
      `Package: ${values.package}`,
      values.message.trim(),
    ];
    setMessage(lines.filter(Boolean).join("\n"));
  };

  const field = (key: Field) => ({
    id: `quote-${key}`,
    value: values[key],
    className: missing.includes(key) ? "bad" : undefined,
    "aria-required": true,
    "aria-invalid": missing.includes(key),
    "aria-describedby": missing.includes(key) ? "quote-error" : undefined,
  });

  const choices = [
    ...packages.map((item) => ({
      value: `${item.name}, ${item.price}`,
      title: item.price,
      text: item.shortPages,
    })),
    { value: "Not sure yet", title: "Not sure", text: "Advise me" },
  ];

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <h3 className="f">Get a quote</h3>
      <div>
        <label htmlFor="quote-name">Your name</label>
        <input
          {...field("name")}
          autoComplete="name"
          onChange={(event) => change("name", event.target.value)}
        />
      </div>
      <div>
        <label htmlFor="quote-reach">Phone or email</label>
        <input
          {...field("reach")}
          onChange={(event) => change("reach", event.target.value)}
        />
      </div>
      <div className="f">
        <label htmlFor="quote-type">What kind of business is it?</label>
        <select
          {...field("type")}
          onChange={(event) => change("type", event.target.value)}
        >
          <option value="">Choose one</option>
          {businessTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>
      <fieldset className="f">
        <legend>Which package fits?</legend>
        <div className="pick">
          {choices.map((choice) => (
            <label key={choice.value}>
              <input
                type="radio"
                name="package"
                value={choice.value}
                checked={values.package === choice.value}
                onChange={() => change("package", choice.value)}
              />
              <span>
                <b>{choice.title}</b>
                {choice.text}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="f">
        <label htmlFor="quote-message">
          Anything we should know? (optional)
        </label>
        <textarea
          id="quote-message"
          value={values.message}
          onChange={(event) => change("message", event.target.value)}
        />
      </div>
      {missing.length > 0 && (
        <p className="err f" id="quote-error" role="alert">
          Please add {joinWithAnd(missing.map((key) => required[key]))}.
        </p>
      )}
      <button className="btn f" type="submit">
        Continue <Icon as={ArrowRight} className="go" />
      </button>
      {message && (
        <div className="done" role="status">
          <p>
            <b>Your message is ready.</b> Press the button to open it in
            WhatsApp, then press send.
          </p>
          <a
            ref={send}
            className="btn wab"
            href={whatsappUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon as={MessageCircle} /> Open in WhatsApp
          </a>
          <a
            className="alt"
            href={`mailto:${site.email}?subject=${encodeURIComponent("Website quote")}&body=${encodeURIComponent(message)}`}
          >
            Send it by email instead
          </a>
        </div>
      )}
    </form>
  );
}
