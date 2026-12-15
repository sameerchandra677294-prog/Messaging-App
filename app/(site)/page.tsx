import Image from "next/image";
import AuthForm from "./components/AuthForm";

const sampleChat = [
  { from: "them", text: "Are we still on for dinner tonight?" },
  { from: "me", text: "Yes! Leaving the office now" },
  { from: "them", text: "Perfect, I'll grab a table" },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 bg-white">
      {/* Left panel: shown on large screens only */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-sky-500 p-12 lg:flex">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white p-2 shadow-sm">
            <Image alt="Logo" height="32" width="32" src="/logo.png" />
          </div>
          <span className="text-lg font-semibold text-white">Messenger</span>
        </div>

        <div className="max-w-md">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white">
            Pick up the conversation where you left off.
          </h1>
          <p className="mt-4 text-base leading-7 text-sky-100">
            Chat one-on-one or in groups, share photos, and see when your friends are online.
          </p>

          <div className="mt-10 space-y-3" aria-hidden="true">
            {sampleChat.map((message, i) => (
              <div
                key={i}
                className={message.from === "me" ? "flex justify-end" : "flex justify-start"}
              >
                <div
                  className={
                    message.from === "me"
                      ? "rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-sm text-sky-700 shadow-sm"
                      : "rounded-2xl rounded-bl-sm bg-sky-600 px-4 py-2.5 text-sm text-white"
                  }
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-sky-100">Your messages sync instantly across devices.</p>

        {/* Soft decorative shape */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-400/40"
        />
      </div>

      {/* Right panel: the form */}
      <div className="flex w-full flex-col justify-center px-6 py-12 sm:px-12 lg:w-1/2">
        <div className="mx-auto w-full max-w-sm">
          <div className="lg:hidden">
            <Image alt="Logo" height="40" width="40" src="/logo.png" />
          </div>
          <AuthForm />
        </div>
      </div>
    </div>
  );
}
