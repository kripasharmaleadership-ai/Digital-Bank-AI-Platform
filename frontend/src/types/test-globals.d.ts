declare module '@testing-library/react' {
  export const render: (...args: unknown[]) => unknown
  export const screen: {
    getByText: (...args: unknown[]) => unknown
    getByRole: (...args: unknown[]) => unknown
    findByText: (...args: unknown[]) => Promise<unknown>
  }
  export const fireEvent: {
    click: (...args: unknown[]) => unknown
  }
}

declare module '@testing-library/jest-dom'

declare module 'vitest' {
  export const describe: (name: string, fn: () => void) => void
  export const expect: (value: unknown) => {
    toBeInTheDocument: () => void
    toBeTruthy: () => void
  }
  export const it: (name: string, fn: () => void | Promise<void>) => void
}

declare module 'react/jsx-runtime' {
  export const jsx: unknown
  export const jsxs: unknown
  export const Fragment: unknown
}
