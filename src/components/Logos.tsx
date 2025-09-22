const Logos = () => {
  return (
    <div className="text-muted-foreground flex items-center gap-2 text-sm">
      <span>Powered by</span>
      <a
        href="https://daisyui.com/"
        target="_blank"
        rel="noopener noreferrer"
        title="DaisyUI"
        className="transition hover:scale-110 hover:opacity-80"
      >
        <img src="/logo-daisyui.svg" alt="DaisyUI logo" className="h-6 w-6" />
        <span className="sr-only">DaisyUI</span>
      </a>
      <span>and</span>
      <a
        href="https://ui.shadcn.com/"
        target="_blank"
        rel="noopener noreferrer"
        title="ShadCN UI"
        className="transition hover:scale-110 hover:opacity-80"
      >
        <img
          src="/logo-shadcn.svg"
          alt="ShadCN logo"
          className="h-6 w-6 dark:invert"
        />
        <span className="sr-only">ShadCN UI</span>
      </a>
    </div>
  );
};

export default Logos;
