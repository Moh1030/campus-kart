import Button from "../ui/Button";

export default function UserMenu() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="ghost">Login</Button>

      <Button>Sign Up</Button>
    </div>
  );
}
