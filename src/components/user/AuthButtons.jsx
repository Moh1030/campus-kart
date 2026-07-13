import { Link } from "react-router-dom";
import Button from "../ui/Button";

export default function AuthButtons() {
  return (
    <div className="flex items-center gap-3">
      <Link to="/login">
        <Button variant="ghost">Login</Button>
      </Link>

      <Link to="/signup">
        <Button>Sign Up</Button>
      </Link>
    </div>
  );
}
