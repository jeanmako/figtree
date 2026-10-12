"use client";

import * as React from "react";
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from "@figtree/ui/components/menu";
import { cn } from "@figtree/ui/lib/utils";

// Base properties shared by all menu items
interface BaseMenuItemDescriptor {
  /** Content the action displays */
  content?: string;
  /** Visually hidden text for screen readers */
  accessibilityLabel?: string;
  /** Icon to display */
  icon?: React.ReactNode;
  /** Action details (e.g., keyboard shortcuts) - only applies to leaf items */
  details?: React.ReactNode;
  /** Disables the item */
  disabled?: boolean;
  /** Zero-indexed numerical position. Overrides default order. */
  index?: number;
}

export interface MenuActionDescriptor extends BaseMenuItemDescriptor {
  onAction?: () => void;
  actions?: MenuActionDescriptor[];
}

export interface MenuSectionDescriptor {
  /** Menu group title */
  title?: string;
  /** List of actions (can include nested submenus) */
  actions: MenuActionDescriptor[];
}

export interface DynamicMenuProps {
  /** The trigger element that opens the menu */
  trigger: React.ReactElement;
  /** Array of menu sections */
  sections: MenuSectionDescriptor[];
  /** Callback when any leaf action in the menu takes place */
  onActionAnyItem?: (action: MenuActionDescriptor) => void;
}

// --- 2. Component Implementation -------------------------------------

export function DynamicMenu({
  trigger,
  sections,
  onActionAnyItem,
}: DynamicMenuProps) {
  // Memoized — this was rebuilding the full recursive sanitize+sort on
  // every render before, unmemoized. Given we just spent several turns
  // diagnosing a real freeze caused by exactly this shape of problem
  // (unstable props feeding components with internal state/effects),
  // this needed to be here.
  const processedSections = React.useMemo(
    () =>
      sections.map((section) => ({
        ...section,
        actions: sanitizeAndSortActions(section.actions),
      })),
    [sections],
  );

  return (
    <Menu>
      <MenuTrigger render={trigger} />

      <MenuPopup className="min-w-48 p-1">
        {processedSections.map((section, sectionIndex) => (
          <div
            key={section.title ?? `section-${sectionIndex}`}
            className="py-1 first:pt-0 last:pb-0"
          >
            {section.title && (
              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground select-none">
                {section.title}
              </div>
            )}

            {renderActions(section.actions, onActionAnyItem)}
          </div>
        ))}
      </MenuPopup>
    </Menu>
  );
}

// --- 3. Recursive Rendering & Sanitization Logic ---------------------

function sanitizeAndSortActions(
  actions: MenuActionDescriptor[],
): MenuActionDescriptor[] {
  return actions
    .map((action, originalIndex) => ({ action, originalIndex }))
    .filter(({ action }) => {
      // Filter out invalid leaf nodes (must have onAction)
      if (!action.actions && !action.onAction) return false;
      // Filter out invalid branch nodes (must have actions array)
      if (
        action.actions &&
        (!Array.isArray(action.actions) || action.actions.length === 0)
      )
        return false;
      return true;
    })
    .map(({ action, originalIndex }) => ({
      // Recursively sanitize nested submenus
      action: action.actions
        ? { ...action, actions: sanitizeAndSortActions(action.actions) }
        : action,
      originalIndex,
    }))
    .sort(
      // Fixed: missing `index` now falls back to original array position,
      // not a shared constant — previously every item without an explicit
      // index compared equal (to 0), silently defeating any item that DID
      // set index:0 to force itself to the front.
      (a, b) =>
        (a.action.index ?? a.originalIndex) -
        (b.action.index ?? b.originalIndex),
    )
    .map(({ action }) => action);
}

function renderActions(
  actions: MenuActionDescriptor[],
  onActionAnyItem?: (action: MenuActionDescriptor) => void,
) {
  return actions.map((action, index) => {
    const key = action.content ?? `item-${index}`;

    // Branch Node: Render Submenu
    if (action.actions) {
      return (
        <MenuSub key={key}>
          <MenuSubTrigger
            disabled={action.disabled}
            aria-label={action.accessibilityLabel}
            className="flex items-center gap-2"
          >
            {action.icon && (
              <span className="shrink-0 text-muted-foreground [&_svg]:size-4">
                {action.icon}
              </span>
            )}
            <span className="truncate flex-1">{action.content}</span>
          </MenuSubTrigger>
          <MenuSubPopup className="min-w-48 p-1">
            {renderActions(action.actions, onActionAnyItem)}
          </MenuSubPopup>
        </MenuSub>
      );
    }

    // Leaf Node: Render Standard Item
    return (
      <MenuItem
        key={key}
        onClick={() => {
          if (action.onAction) {
            action.onAction();
            onActionAnyItem?.(action);
          }
        }}
        disabled={action.disabled}
        aria-label={action.accessibilityLabel}
        className={cn(
          "flex items-center justify-between gap-2",
          action.disabled && "opacity-50 cursor-not-allowed",
        )}
      >
        <div className="flex items-center gap-2 min-w-0">
          {action.icon && (
            <span className="shrink-0 text-muted-foreground [&_svg]:size-4">
              {action.icon}
            </span>
          )}
          <span className="truncate">{action.content}</span>
        </div>

        {action.details && (
          <span className="shrink-0 ml-auto text-xs text-muted-foreground pl-4">
            {action.details}
          </span>
        )}
      </MenuItem>
    );
  });
}