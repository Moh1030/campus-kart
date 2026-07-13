import Logo from "../layout/Logo";
import NavLinks from "../layout/NavLinks";
import UserMenu from "../user/UserMenu";
import Container from "../layout/Container";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <NavLinks />

          <UserMenu />
        </div>
      </Container>
    </header>
  );
}
