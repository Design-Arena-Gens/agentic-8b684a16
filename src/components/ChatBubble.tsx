import { ReactNode } from "react";

type ChatBubbleProps = {
  role: "coach" | "user";
  children: ReactNode;
  delay?: number;
};

export const ChatBubble = ({ role, children, delay = 0 }: ChatBubbleProps) => {
  const isCoach = role === "coach";
  return (
    <div
      className={`max-w-[80%] rounded-3xl p-4 text-base shadow-lg md:text-lg ${
        isCoach
          ? "self-start bg-white/10 text-white"
          : "self-end bg-accent-orange text-white"
      } animate-slideFade`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};
