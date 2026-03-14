import * as React from 'react';

type ViewMode = 'admin' | 'user';

interface ViewModeContextValue {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

const ViewModeContext = React.createContext<ViewModeContextValue | undefined>(undefined);

export const ViewModeProvider = ({ children }: { children: React.ReactNode }) => {
  const [viewMode, setViewMode] = React.useState<ViewMode>('admin');

  return <ViewModeContext.Provider value={{ viewMode, setViewMode }}>{children}</ViewModeContext.Provider>;
};

ViewModeProvider.displayName = 'ViewModeProvider';

export const useViewMode = () => {
  const context = React.useContext(ViewModeContext);
  if (!context) {
    throw new Error('useViewMode must be used within a ViewModeProvider');
  }
  return context;
};
