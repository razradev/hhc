import { Compass, CornerDownRight, Hexagon } from "lucide-solid";
import { createSignal, onCleanup, onMount } from "solid-js";
import Button from "~/components/Button";

export default function Home() {
  let lastScrollTop = 0;
  const [navbarFixed, setNavbarFixed] = createSignal(false)
  const [hidden, setHidden] = createSignal(false);

  const handleScroll = () => {
    const currentScroll =
      window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > lastScrollTop && currentScroll > 50) setHidden(true);
    else setHidden(false);

    setNavbarFixed(currentScroll < lastScrollTop);

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  };

  onMount(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
  });

  onCleanup(() => {
    window.removeEventListener("scroll", handleScroll);
  });

  return (
    <div>
      <nav
        class={`${hidden() && navbarFixed() ? "-translate-y-full" : ""} transform-translate duration-400 bg-background ${navbarFixed() ? "fixed" : "absolute"} top-0 left-0 z-1 w-full px-4`}
      >
        <div class="flex h-16 items-center">
          <div class="flex h-8 w-12 flex-1 shrink-0">
            <img src="/HHC.svg" />
          </div>
          <div class="flex shrink">
            <Button>
              <p>Home</p>
            </Button>
            <Button>
              <p>Schedule</p>
            </Button>
            <Button>
              <p>Photos</p>
            </Button>
            <Button>
              <p>About</p>
            </Button>
          </div>
          <div class="flex flex-1 justify-end gap-x-4">
            <Button type="container">
              <p>Login</p>
            </Button>
            <Button type="primary">
              <p>Join</p>
            </Button>
          </div>
        </div>
      </nav>
      <div class="h-16" />
      <section
        id="hero"
        class="relative flex flex-col items-center gap-y-4 py-32"
      >
        <Hexagon class="text-primary center size-96 blur-3xl" />
        <h1>
          Learn to code.
          <br />
          Learn to win.
        </h1>
        <p class="text-center">
          Grow your skills from "Hello, world!" to
          <br />
          real projects and competitions
        </p>
        <div class="flex gap-x-2">
          <Button type="primary">
            <p>Join</p>
            <CornerDownRight />
          </Button>
          <Button type="text">
            <p>Explore</p>
            <Compass />
          </Button>
        </div>
      </section>

      <section
        id="hero"
        class="relative flex flex-col items-center gap-y-4 py-128"
      >
        <Hexagon class="text-primary center size-96 blur-3xl" />
        <h1>
          Learn to code.
          <br />
          Learn to win.
        </h1>
        <p class="text-center">
          Grow your skills from "Hello, world!" to
          <br />
          real projects and competitions
        </p>
        <div class="flex gap-x-2">
          <Button type="primary">
            <p>Join</p>
            <CornerDownRight />
          </Button>
          <Button type="text">
            <p>Explore</p>
            <Compass />
          </Button>
        </div>
      </section>
    </div>
  );
}
