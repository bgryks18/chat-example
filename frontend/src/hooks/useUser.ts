import { useCallback } from "react";
import { useAtom } from "jotai";
import { userAtom } from "../atoms/user";

export const useUser = () => {
  const [user, setUser] = useAtom(userAtom);

  const join = useCallback(
    (username: string): void => {
      const trimmed = username.trim();
      if (trimmed) setUser(trimmed);
    },
    [setUser],
  );

  const logout = useCallback((): void => {
    setUser(null);
  }, [setUser]);

  return { user, join, logout };
};
