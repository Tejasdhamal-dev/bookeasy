// Two looks for the button: "primary" (filled) and "outline" (border only).
// We keep the class names in an object so they are easy to find and change.
const styles = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-700",
  outline: "border border-indigo-600 text-indigo-600 hover:bg-indigo-50",
};

// children = whatever you write between <Button> and </Button>
// variant = which look to use. If you pass nothing, "primary" is used.
export default function Button({ children, variant = "primary" }) {
  return (
    <button
      className={`rounded-lg px-5 py-2.5 font-medium transition-colors ${styles[variant]}`}
    >
      {children}
    </button>
  );
}