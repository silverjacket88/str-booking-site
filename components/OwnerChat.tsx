import Image from "next/image";

type Sender = "guest" | "owner" | "team";

export type ChatItem =
  | { time: string }
  | { from: Sender; messages: string[]; guidebook?: boolean };

const senderLabel: Record<Sender, string> = {
  guest: "Sarah, guest",
  owner: "David, owner",
  team: "Alderford Homes team",
};

function Avatar({ from }: { from: Sender }) {
  if (from === "guest") {
    return (
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#b9ad94] text-[17px] font-semibold text-ink"
      >
        S
      </span>
    );
  }
  return (
    <Image
      src={from === "team" ? "/for-owners/team-avatar.jpg" : "/for-owners/owner-avatar.jpg"}
      alt=""
      width={44}
      height={44}
      className="h-11 w-11 shrink-0 rounded-full object-cover"
    />
  );
}

function Bubble({ text, out, tail }: { text: string; out: boolean; tail: boolean }) {
  return (
    <div
      className={`relative rounded-[23px] px-[19px] py-3 text-[17px] leading-[1.4] shadow-[0_5px_14px_-7px_rgba(38,36,31,0.4)] ${
        out ? "bg-forest text-cream" : "bg-[#dfd9c9] text-ink"
      }`}
    >
      <span className="relative z-[1]">{text}</span>
      {tail && (
        <svg
          aria-hidden="true"
          width="30"
          height="30"
          viewBox="0 0 22 22"
          className={`absolute bottom-0 ${
            out ? "-right-[11px] fill-forest" : "-left-[11px] -scale-x-100 fill-[#dfd9c9]"
          }`}
        >
          <path d="M2 0H14C14 10 16 17 22 21C14 23 6 20 2 14Z" />
        </svg>
      )}
    </div>
  );
}

function GuidebookCard() {
  return (
    <div className="my-0.5 w-[230px] max-w-full overflow-hidden rounded-2xl border border-[#d3c6a8] bg-cream shadow-[0_5px_14px_-7px_rgba(38,36,31,0.4)]">
      <div className="relative h-[104px]">
        <Image
          src="/for-owners/living.jpg"
          alt=""
          fill
          sizes="230px"
          className="object-cover saturate-[0.85]"
        />
      </div>
      <div className="px-[15px] pb-3 pt-[11px]">
        <p className="text-[15px] font-semibold leading-[1.3]">Welcome guidebook</p>
        <p className="mt-[3px] text-[13px] leading-[1.4] text-ink-soft">
          Wifi, check-in and cabin info
        </p>
      </div>
    </div>
  );
}

export default function OwnerChat({ items }: { items: ChatItem[] }) {
  const firstIndex = (from: Sender) =>
    items.findIndex((item) => "from" in item && item.from === from);

  return (
    <div className="overflow-hidden rounded-[28px] bg-paper text-ink shadow-[0_24px_60px_-28px_rgba(20,24,18,0.55)]">
      <div className="border-b border-line px-6 py-[18px] text-center">
        <p className="text-[17px] font-semibold leading-[1.3]">Sarah</p>
        <p className="mt-0.5 text-sm leading-[1.3] text-ink-soft">Staying at David&apos;s cabin</p>
      </div>
      <div className="flex flex-col gap-3.5 px-3.5 pb-[30px] pt-5 min-[481px]:px-[22px]">
        {items.map((item, i) => {
          if ("time" in item) {
            return (
              <p key={i} className="mb-1 mt-3.5 text-center text-[13px] font-medium text-ink-soft">
                {item.time}
              </p>
            );
          }
          const out = item.from !== "guest";
          return (
            <div key={i} className={`flex items-end gap-[17px] ${out ? "justify-end" : ""}`}>
              {!out && <Avatar from={item.from} />}
              <div
                className={`flex min-w-0 max-w-[78%] flex-col gap-[5px] ${
                  out ? "items-end" : "items-start"
                }`}
              >
                <span
                  className={
                    firstIndex(item.from) === i ? "px-2 text-[13px] text-ink-soft" : "sr-only"
                  }
                >
                  {senderLabel[item.from]}
                </span>
                {item.messages.map((text, m) => (
                  <Bubble
                    key={text}
                    text={text}
                    out={out}
                    tail={!item.guidebook && m === item.messages.length - 1}
                  />
                ))}
                {item.guidebook && <GuidebookCard />}
              </div>
              {out && <Avatar from={item.from} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
