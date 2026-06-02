declare module "clsx" {
  export type ClassValue = any
  export function clsx(...inputs: any[]): string
  export default clsx
}

declare module "tailwind-merge" {
  export function twMerge(...inputs: any[]): string
}

declare module "@astrouxds/astro-web-components/loader" {
  export function defineCustomElements(win: any): Promise<void>
}

declare module "react" {
  export type ReactNode = any
  export type CSSProperties = any
  export type Dispatch<T> = any
  export type SetStateAction<T> = any
  export type FC<P = {}> = (props: P) => any
  export type HTMLAttributes<T> = any
  export type ButtonHTMLAttributes<T> = any
  export type InputHTMLAttributes<T> = any
  export type TextareaHTMLAttributes<T> = any

  const React: {
    Fragment: any
    createElement: (...args: any[]) => any
    createContext: <T>(defaultValue?: T) => any
    useContext: (ctx: any) => any
    memo: (component: any) => any
    forwardRef: <T, P = {}>(render: any) => any
    useCallback: <T extends (...args: any[]) => any>(fn: T, deps: any[]) => T
    useEffect: (effect: any, deps?: any[]) => void
    useLayoutEffect: (effect: any, deps?: any[]) => void
    useMemo: <T>(factory: () => T, deps: any[]) => T
    useRef: <T>(initial: T) => { current: T }
    useState: <T>(initial: T | (() => T)) => [T, any]
  }

  export default React

  export const Fragment: any
  export function createElement(...args: any[]): any
  export function createContext<T>(defaultValue?: T): any
  export function useContext(ctx: any): any
  export function memo(component: any): any
  export function forwardRef<T, P = {}>(render: any): any

  export function useCallback<T extends (...args: any[]) => any>(fn: T, deps: any[]): T
  export function useEffect(effect: any, deps?: any[]): void
  export function useLayoutEffect(effect: any, deps?: any[]): void
  export function useMemo<T>(factory: () => T, deps: any[]): T
  export function useRef<T>(initial: T): { current: T }
  export function useState<T>(initial: T | (() => T)): [T, any]
}

declare module "react/jsx-runtime" {
  export const jsx: any
  export const jsxs: any
  export const Fragment: any
}

declare module "react/jsx-dev-runtime" {
  export const jsxDEV: any
  export const Fragment: any
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any
  }
}

declare namespace React {
  type ReactNode = any
  type CSSProperties = any
  type Dispatch<T> = any
  type SetStateAction<T> = any
  type FC<P = {}> = (props: P) => any
  type HTMLAttributes<T> = any
  type ButtonHTMLAttributes<T> = any
  type InputHTMLAttributes<T> = any
  type TextareaHTMLAttributes<T> = any
}
