import { HIDE_CODE_SCROLLBARS } from "@/lib/hide-code-scrollbar-class";

export const CLI_MANUAL_DOT_ROW_H = 6;
export const CLI_MANUAL_DOT_GAP_PX = 9;

/** Shiki / install command blocks: scrollbar hiding + min height; collapse / expand and max heights are handled in the install toolbar code shell. */
export const DIALOG_CODE_SCROLL_CLASS = ["min-h-0", HIDE_CODE_SCROLLBARS].join(" ");
