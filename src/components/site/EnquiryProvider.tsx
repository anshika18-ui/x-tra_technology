"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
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

/** A product someone picked from the brand list, e.g. Fortinet → Firewalls. */
export type BrandPick = { brand: string; product: BrandProduct };

type Enquiry = {
  /** The open solution, or null when a phone visitor has closed them all. */
  open: SolutionSlug | null;
  isDesktop: boolean;
  pick: BrandPick | null;
  topic: string;
  /** True when a link on the page chose the topic, rather than the visitor. */
  topicIsSuggested: boolean;
  openSolution: (slug: SolutionSlug, pick?: BrandPick) => void;
  closeSolution: () => void;
  changeTopic: (topic: string) => void;
  ask: (topic?: string) => void;
};

const Context = createContext<Enquiry | null>(null);

export function useEnquiry() {
  const value = useContext(Context);
  if (!value) throw new Error("useEnquiry needs an EnquiryProvider");
  return value;
}

const DESKTOP = "(min-width: 64rem)";
const subscribeDesktop = (notify: () => void) => {
  const query = matchMedia(DESKTOP);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const noSubscription = () => () => {};

const slugFromHash = (hash: string) =>
  solutions.find((s) => `#${s.slug}` === hash)?.slug ?? null;

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    () => matchMedia(DESKTOP).matches,
    () => true
  );
  const landingSlug = useSyncExternalStore(
    noSubscription,
    () => slugFromHash(location.hash),
    () => null
  );
  // undefined: nothing chosen yet, so follow the address or the default.
  const [chosen, setChosen] = useState<SolutionSlug | null | undefined>();
  const [pick, setPick] = useState<BrandPick | null>(null);
  const [topic, setTopic] = useState<string>(topics.help);
  const [source, setSource] = useState<"default" | "page" | "visitor">(
    "default"
  );

  const wanted = chosen === undefined ? landingSlug : chosen;
  const open = wanted ?? (isDesktop ? solutions[0].slug : null);

  const openSolution = useCallback(
    (slug: SolutionSlug, nextPick?: BrandPick) => {
      setChosen(slug);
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
      if (slug) openSolution(slug);
    };
    addEventListener("hashchange", onHashChange);
    return () => removeEventListener("hashchange", onHashChange);
  }, [openSolution]);

  const value = useMemo<Enquiry>(
    () => ({
      open,
      isDesktop,
      pick,
      topic,
      topicIsSuggested: source === "page",
      openSolution,
      closeSolution: () => setChosen(null),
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
    [open, isDesktop, pick, topic, source, openSolution]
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

/** Opens a solution and takes the visitor to it. A normal link without JS. */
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
  const { openSolution } = useEnquiry();
  return useCallback(
    (slug: SolutionSlug, pick?: BrandPick) => {
      // Lay out the opened panel first, so the scroll lands in the right place.
      flushSync(() => openSolution(slug, pick));
      history.pushState(null, "", `#${slug}`);
      const row = document.getElementById(slug);
      row?.scrollIntoView();
      row?.querySelector("button")?.focus({ preventScroll: true });
    },
    [openSolution]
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
