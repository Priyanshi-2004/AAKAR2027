import { createContext, useCallback, useContext, useMemo, useState } from "react";

const RegisterContext = createContext(null);

export function RegisterProvider({ children, modal }) {
  const [open, setOpen] = useState(false);
  const [presetEvent, setPresetEvent] = useState("");

  const openRegister = useCallback((eventName = "") => {
    setPresetEvent(eventName);
    setOpen(true);
  }, []);

  const closeRegister = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ openRegister, closeRegister, open, presetEvent }),
    [openRegister, closeRegister, open, presetEvent]
  );

  return (
    <RegisterContext.Provider value={value}>
      {children}
      {modal}
    </RegisterContext.Provider>
  );
}

export function useRegister() {
  const ctx = useContext(RegisterContext);
  if (!ctx) throw new Error("useRegister must be used inside RegisterProvider");
  return ctx;
}
