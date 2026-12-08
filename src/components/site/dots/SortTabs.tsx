"use client";

import Segments from "../Segments";
import { VIEWS } from "./data";

type Props = {
  value: number;
  onChange: (view: number) => void;
  /** 1-5 on the keyboard jump straight to a view, from anywhere on the page */
  hotkeys?: boolean;
  className?: string;
};

const ITEMS = VIEWS.map((v) => ({ label: v.key }));

// The five ways to sort the messages.
export default function SortTabs({ value, onChange, hotkeys = false, className = "" }: Props) {
  return <Segments items={ITEMS} value={value} onChange={onChange} hotkeys={hotkeys} label="Sort the messages" className={className} />;
}
