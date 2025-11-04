import { useEffect, useCallback } from "react";
import { Toaster, toast } from "sonner";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "What key did I just press?" },
    {
      name: "description",
      content: "Display the keys the user presses in large text.",
    },
  ];
}

export default function Home() {
  const toastText = useCallback(async (keyName: string) => {
    toast.custom(
      () => (
        <div className="flex justify-center w-full">
          <div className="rounded-3xl bg-gray-900/90 px-8 py-5 text-4xl font-semibold text-white shadow-2xl">
            {keyName}
          </div>
        </div>
      ),
      {
        duration: 2000,
        unstyled: true,
        position: "bottom-center",
        style: { width: "100%", display: "flex", justifyContent: "center", textAlign: "center" },
      },
    );
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const keyName = getReadableKeyName(event);
      toastText(keyName)
    };

    window.addEventListener("keydown", handleKeyDown);

    toastText("Press any key to get started");
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toastText]);

  return (
    <>
      <main className="min-h-screen flex flex-col">
        <header className="pt-12 pb-16 flex flex-col items-center gap-4">
          <h1 className="text-4xl font-semibold tracking-tight">
            What key did I just press?
          </h1>
          <p className="text-xs text-gray-600 dark:text-gray-300">
            Made by {" "}
            <a
              href="https://x.com/leplay_"
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 hover:underline"
            >
              leplay
            </a>
          </p>
        </header>
        <div className="flex-1" />
      </main>
      <Toaster
        position="bottom-center"
        expand={true}
        toastOptions={{ classNames: { toast: "bg-transparent shadow-none" } }}
      />
    </>
  );
}

function getReadableKeyName(event: KeyboardEvent) {
  let isMac = false;
  if (typeof navigator !== "undefined") {
    const platform = navigator.userAgentData?.platform ?? navigator.platform;
    isMac = platform.toLowerCase().includes("mac");
  }

  if (event.key === " ") {
    return "Space";
  }

  if (event.key === "Meta") {
    return event.metaKey && isMac ? "Command" : "Meta";
  }

  if (event.key === "Alt") {
    return isMac ? "Option" : "Alt";
  }

  return event.key.length === 1 ? event.key.toUpperCase() : event.key;
}
