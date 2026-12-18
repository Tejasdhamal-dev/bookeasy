/*
  IMPORT: bring the component in from its file.
  The path is relative to this file, and a default export is imported
  without curly braces.
*/
import Button from "./components/ui/Button";

export default function App() {
  return (
    <main className="min-h-screen space-y-8 bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-brand-600">Button test</h1>

      {/* Variants: same component, different look through props */}
      <section className="flex flex-wrap gap-4">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
      </section>

      {/* Sizes */}
      <section className="flex flex-wrap items-center gap-4">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </section>

      {/* States: onClick arrives inside ...rest and reaches <button> */}
      <section className="flex flex-wrap gap-4">
        <Button onClick={() => alert("Clicked!")}>Click me</Button>
        <Button disabled>Disabled</Button>
      </section>
    </main>
  );
}