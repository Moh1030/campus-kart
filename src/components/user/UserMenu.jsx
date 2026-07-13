import { useState } from "react";
import useAuth from "../../hooks/useAuth";

import AuthButtons from "./AuthButtons";
import UserAvatar from "./UserAvatar";
import UserDropdown from "./UserDropdown";

export default function UserMenu() {
  const { user, logout } = useAuth();

  const [open, setOpen] = useState(false);

  if (!user) {
    return <AuthButtons />;
  }

  return (
    <div className="relative">
      <UserAvatar user={user} onClick={() => setOpen(!open)} />

      {open && <UserDropdown logout={logout} />}
    </div>
  );
}
