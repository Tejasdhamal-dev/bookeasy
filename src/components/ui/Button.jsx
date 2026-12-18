/*
  WHY lookup objects?
  Instead of long if/else chains, we store the styles in an object
  and pick one by key: variants["primary"].

  WHY full class names written out?
  Tailwind scans your files for COMPLETE class strings.
  `bg-${color}-600` would NOT work, because Tailwind can't see the final
  class name and won't generate its CSS. Always write the full class.
*/
const variants = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 focus-visible:outline-brand-600",
  secondary:
    "bg-white text-brand-700 border border-brand-600 hover:bg-brand-50 focus-visible:outline-brand-600",
  danger:
    "bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

/*
  PROPS and DESTRUCTURING
  A component is a function that receives one object called "props".
  We unpack it right in the parameters: { variant, size, ... }

  DEFAULT VALUES
  variant = "primary" means: if nobody passes variant, use "primary".
  This makes the component easy to use: <Button>Save</Button> just works.

  ...rest
  The rest operator collects every other prop (className, aria-label, id...)
  into one object. We pass it on to <button> so the component stays
  flexible without us listing every possible prop.
*/
export default function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  className = "",
  ...rest
}) {
  /*
    TEMPLATE LITERAL: a string made with backticks that can contain
    ${values}. We join the shared, variant, size and extra classes.
    Shared styles are written once instead of repeated in every variant.
  */
  const classes = `
    inline-flex items-center justify-center gap-2
    rounded-lg font-medium cursor-pointer
    transition-colors duration-150
    focus-visible:outline-2 focus-visible:outline-offset-2
    disabled:cursor-not-allowed disabled:opacity-50
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `;

  return (
    <button
      /*
        WHY type="button" by default?
        Inside a <form>, a button with no type acts as "submit" and
        reloads the page. Defaulting to "button" prevents that bug.
        For a real submit, pass type="submit".
      */
      type={type}
      /*
        disabled is a real HTML attribute. The browser itself blocks
        clicks and keyboard use, so we don't need extra JS logic.
        Tailwind's disabled: classes style it.
      */
      disabled={disabled}
      /*
        focus-visible (in the classes above) shows an outline only when
        someone navigates with the keyboard (Tab key). This is an
        accessibility requirement, not decoration.
      */
      className={classes}
      /*
        {...rest} passes onClick, aria-label and others straight
        through to the real <button> element.
      */
      {...rest}
    >
      {/*
        children is whatever you put between the tags:
        <Button>Book now</Button> makes children = "Book now".
        This is what makes components reusable.
      */}
      {children}
    </button>
  );
}