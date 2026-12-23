import Button from "../ui/Button";

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      {/* mx-auto centers the box. max-w-6xl stops it getting too wide.
          flex puts the items in one row. justify-between pushes them apart. */}
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo text */}
        <span className="text-xl font-bold text-indigo-600">BookEasy</span>

        {/* Links. "hidden md:flex" = hidden on phones, shown on bigger screens.
            This is how you build a responsive design. */}
        <ul className="hidden gap-8 text-gray-600 md:flex">
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        

        {/* Two buttons using our reusable component */}
        <div className="flex gap-3">
          <Button variant="outline">Log in</Button>
          <Button>Get started</Button>
        </div>
      </nav>
    </header>

  );
}
