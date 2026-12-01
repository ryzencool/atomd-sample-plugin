// Typed helpers for atomd's plugin API 1 (https://dinox.info/guides/atomd-plugins/host-api).
// Copy this file into your plugin; it only wraps `host` from "nsh".
import { host } from "nsh";

export type NoteRef = { path: string; title: string };
export type Note = NoteRef & { markdown: string; selection: string | null };
export type Edit = { find: string; replace: string };

export type Tone = "muted" | "faint" | "danger" | "accent";
export type IconName =
  | "sparkles" | "rotate" | "x" | "arrow-up" | "stop" | "note" | "check" | "plus"
  | "search" | "copy" | "trash" | "link" | "list" | "todo" | "settings" | "folder";

export type Element =
  | { type: "column" | "row"; children: Element[]; gap?: number; justify?: "start" | "center" | "end" | "between" }
  | { type: "card" | "bubble" | "composer"; children: Element[] }
  | {
      type: "text"; text: string; tone?: Tone; size?: "xs" | "sm" | "lg";
      weight?: "medium" | "semibold"; mono?: boolean; strike?: boolean; center?: boolean;
    }
  | { type: "icon"; name: IconName; size?: number; tone?: Tone }
  | { type: "chip"; text: string; icon?: IconName }
  | { type: "status"; text: string }
  | { type: "empty"; icon?: IconName; title: string; text?: string }
  | { type: "diff"; before: string; after: string }
  | { type: "divider" }
  | { type: "button"; id: string; label: string; variant?: "primary"; submits?: string }
  | { type: "icon_button"; id: string; icon: IconName; label: string; variant?: "round" }
  | { type: "input"; id: string; placeholder?: string; multiline?: boolean; autofocus?: boolean };

export type SidebarContent = {
  actions?: { id: string; icon: IconName; label: string }[];
  body?: Element[];
  footer?: Element[];
  follow?: boolean;
};

export type ViewEvent = { view: string; id: string; action: "press" | "submit"; value: string | null };

export const params = host.params as { api: number; pluginId: string; vault: string };

/** The open note as in the editor (unsaved typing included), or null. Needs `atomd.note.read`. */
export const readNote = () => host.call<Note | null>("atomd.note.read");

/** Replaces each `find` (which must occur once) with `replace`, as one undo step. Needs `atomd.note.applyEdits`. */
export const applyEdits = (path: string, edits: Edit[]) =>
  host.call<null>("atomd.note.applyEdits", { path, edits });

/** Replaces what the sidebar shows. Needs `atomd.ui.render`. */
export const renderSidebar = (content: SidebarContent) =>
  host.post("atomd.ui.render", { view: "sidebar", content });

/** Shows a toast. Needs `atomd.ui.notify`. */
export const notify = (message: string) => host.post("atomd.ui.notify", { message });

/** At start and whenever the open note changes (needs `atomd.note.read`). */
export const onNoteChanged = (fn: (note: NoteRef | null) => void) =>
  host.on<{ note: NoteRef | null }>("atomd.note.changed", (d) => fn(d.note));

/** The user pressed a button or submitted an input of one of your views. */
export const onViewEvent = (fn: (e: ViewEvent) => void) => host.on<ViewEvent>("atomd.view.event", fn);

/** The user ran one of the commands in your manifest. */
export const onCommand = (fn: (id: string) => void) =>
  host.on<{ id: string }>("atomd.command", (d) => fn(d.id));
