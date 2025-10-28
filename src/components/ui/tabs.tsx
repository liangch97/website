import * as React from 'react';
import { cn } from '@/utils/cn';

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
  tabsId: string;
  orientation: 'horizontal' | 'vertical';
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within <Tabs>');
  }
  return context;
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
}

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    { className, value: valueProp, defaultValue, onValueChange, orientation = 'horizontal', children, ...props },
    ref
  ) => {
    const tabsId = React.useId();
    const [internalValue, setInternalValue] = React.useState(defaultValue ?? '');

    const isControlled = valueProp !== undefined;
    const currentValue = isControlled ? valueProp! : internalValue;

    const setValue = React.useCallback(
      (nextValue: string) => {
        if (!isControlled) {
          setInternalValue(nextValue);
        }
        onValueChange?.(nextValue);
      },
      [isControlled, onValueChange]
    );

    const context: TabsContextValue = React.useMemo(
      () => ({ value: currentValue, setValue, tabsId, orientation }),
      [currentValue, setValue, tabsId, orientation]
    );

    return (
      <TabsContext.Provider value={context}>
        <div
          ref={ref}
          className={cn('flex w-full flex-col gap-3', className)}
          data-orientation={orientation}
          {...props}
        >
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);

Tabs.displayName = 'Tabs';

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {}

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, children, ...props }, ref) => {
    const { tabsId, orientation } = useTabsContext();

    return (
      <div
        ref={ref}
        role="tablist"
        aria-orientation={orientation}
        className={cn(
          'inline-flex rounded-lg bg-neutral-100 p-1 text-sm font-medium text-neutral-600',
          orientation === 'horizontal' ? 'flex-row' : 'flex-col',
          className
        )}
        id={`${tabsId}-tablist`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

TabsList.displayName = 'TabsList';

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, disabled, children, ...props }, ref) => {
    const { value: selectedValue, setValue, tabsId, orientation } = useTabsContext();
    const triggerRef = React.useRef<HTMLButtonElement | null>(null);
    React.useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement);

    const isActive = selectedValue === value;

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
      const list = triggerRef.current?.closest('[role="tablist"]');
      if (!list) return;

      const triggers = Array.from(list.querySelectorAll('[role="tab"]')) as HTMLButtonElement[];
      const currentIndex = triggers.indexOf(triggerRef.current as HTMLButtonElement);

      if (orientation === 'horizontal') {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          const next = triggers[(currentIndex + 1) % triggers.length];
          next?.focus();
          next?.click();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          const prev = triggers[(currentIndex - 1 + triggers.length) % triggers.length];
          prev?.focus();
          prev?.click();
        }
      }

      if (orientation === 'vertical') {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          const next = triggers[(currentIndex + 1) % triggers.length];
          next?.focus();
          next?.click();
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          const prev = triggers[(currentIndex - 1 + triggers.length) % triggers.length];
          prev?.focus();
          prev?.click();
        }
      }

      if (event.key === 'Home') {
        event.preventDefault();
        triggers[0]?.focus();
        triggers[0]?.click();
      }

      if (event.key === 'End') {
        event.preventDefault();
        const last = triggers[triggers.length - 1];
        last?.focus();
        last?.click();
      }
    };

    return (
      <button
        ref={triggerRef}
        role="tab"
        id={`${tabsId}-tab-${value}`}
        type="button"
        aria-selected={isActive}
        aria-controls={`${tabsId}-panel-${value}`}
        tabIndex={isActive ? 0 : -1}
        disabled={disabled}
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
          isActive ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-800',
          disabled && 'cursor-not-allowed opacity-50',
          className
        )}
        onClick={() => !disabled && setValue(value)}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
      </button>
    );
  }
);

TabsTrigger.displayName = 'TabsTrigger';

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, children, ...props }, ref) => {
    const { value: selectedValue, tabsId } = useTabsContext();
    const isActive = selectedValue === value;

    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${tabsId}-panel-${value}`}
        aria-labelledby={`${tabsId}-tab-${value}`}
        tabIndex={0}
        hidden={!isActive}
        className={cn('rounded-lg border border-neutral-200 bg-white p-6 shadow-sm', className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

TabsContent.displayName = 'TabsContent';
