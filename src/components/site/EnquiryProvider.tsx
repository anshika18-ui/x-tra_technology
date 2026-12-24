"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import {
  solutions,
  topics,
  type BrandProduct,
  type SolutionSlug,
} from "@/data/site";

/** A product someone picked from the brand row, e.g. Fortinet → Firewalls. */
export type BrandPick = { brand: string; product: BrandProduct };

type Enquiry = {
  pick: BrandPick | null;
  topic: string;
  /** True when a link on the page chose the topic, rather than the visitor. */
  topicIsSuggested: boolean;
  chooseSolution: (slug: SolutionSlug, pick?: BrandPick) => void;
  changeTopic: (topic: string) => void;
  ask: (topic?: string) => void;
};

const Context = createContext<Enquiry | null>(null);

export function useEnquiry() {
  const value = useContext(Context);
  if (!value) throw new Error("useEnquiry needs an EnquiryProvider");
  return value;
}

const slugFromHash = (hash: string) =>
  solutions.find((s) => `#${s.slug}` === hash)?.slug ?? null;

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [pick, setPick] = useState<BrandPick | null>(null);
  const [topic, setTopic] = useState<string>(topics.help);
  const [source, setSource] = useState<"default" | "page" | "visitor">(
    "default"
  );

  const chooseSolution = useCallback(
    (slug: SolutionSlug, nextPick?: BrandPick) => {
      setPick(nextPick ?? null);
      const suggestion =
        nextPick?.product.topic ?? solutions.find((s) => s.slug === slug)!.name;
      // Browsing suggests a topic but never overrides one the visitor set.
      setSource((current) => {
        if (current === "visitor") return current;
        setTopic(suggestion);
        return "page";
      });
    },
    []
  );

  useEffect(() => {
    const onHashChange = () => {
      const slug = slugFromHash(location.hash);
      if (slug) chooseSolution(slug);
    };
    addEventListener("hashchange", onHashChange);
    return () => removeEventListener("hashchange", onHashChange);
  }, [chooseSolution]);

  const value = useMemo<Enquiry>(
    () => ({
      pick,
      topic,
      topicIsSuggested: source === "page",
      chooseSolution,
      changeTopic: (next) => {
        setTopic(next);
        setSource("visitor");
      },
      ask: (next) => {
        if (next) {
          setTopic(next);
          setSource("page");
        }
        goToForm();
      },
    }),
    [pick, topic, source, chooseSolution]
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

function goToForm() {
  const form = document.getElementById("enquiry");
  if (!form) return;
  history.pushState(null, "", "#enquiry");
  form.scrollIntoView();
  // With a mouse, go straight to typing. On touch screens, focus the form
  // itself so the keyboard does not cover it.
  const target = matchMedia("(pointer: fine)").matches
    ? form.querySelector<HTMLElement>("#name")
    : form;
  target?.focus({ preventScroll: true });
}

const isPlainClick = (event: MouseEvent) =>
  event.button === 0 &&
  !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);

/** Takes the visitor to a solution. A normal link without JS. */
export function SolutionLink({
  slug,
  pick,
  ...props
}: { slug: SolutionSlug; pick?: BrandPick } & ComponentProps<"a">) {
  const goTo = useGoToSolution();
  return (
    <a
      {...props}
      href={`#${slug}`}
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        event.preventDefault();
        goTo(slug, pick);
      }}
    />
  );
}

export function useGoToSolution() {
  const { chooseSolution } = useEnquiry();
  return useCallback(
    (slug: SolutionSlug, pick?: BrandPick) => {
      // Apply the brand first, so the scroll lands in the right place.
      flushSync(() => chooseSolution(slug, pick));
      history.pushState(null, "", `#${slug}`);
      const solution = document.getElementById(slug);
      solution?.scrollIntoView();
      solution?.focus({ preventScroll: true });
    },
    [chooseSolution]
  );
}

/** Takes the visitor to the form, with a topic if one is given. */
export function AskLink({
  topic,
  ...props
}: { topic?: string } & ComponentProps<"a">) {
  const { ask } = useEnquiry();
  return (
    <a
      {...props}
      href="#enquiry"
      onClick={(event) => {
        props.onClick?.(event);
        if (!isPlainClick(event)) return;
        event.preventDefault();
        ask(topic);
      }}
    />
  );
}
