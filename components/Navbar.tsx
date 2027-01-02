import Button from "./ui/Button";
import NavbarNav from "./NavbarNav";
import NavbarShell from "./NavbarShell";
import NavbarLogo from "./NavbarLogo";

export default function Navbar() {
  return (
    <NavbarShell>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Logo */}
        <NavbarLogo />

        {/* Navigation Links */}
        <NavbarNav />

        {/* Register CTA */}
        <div className="flex items-center gap-4">
          <Button href="/enroll" variant="primary" shape="pill" size="md">
            Register now
          </Button>
          <Button href="/login" variant="outline" shape="pill" size="md">
            Login
          </Button>
        </div>
      </div>
    </NavbarShell>
  );
}
