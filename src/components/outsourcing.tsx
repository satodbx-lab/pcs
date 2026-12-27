import { SectionHead } from "@/components/section-head";
import { Reveal } from "@/components/reveal";
import { TrackedLink } from "@/components/tracked-link";

const services = [
  {
    title: "経理代行",
    body: "記帳、請求書の発行、入金確認、月次集計。税務申告は税理士の仕事ですので、申告にそのまま渡せる状態まで整えます。",
  },
  {
    title: "営業代行",
    body: "SNS投稿、動画作成、問い合わせ対応の下準備など。集客の発信を、続く形で回します。",
  },
  {
    title: "経理＋営業セット",
    body: "本業以外の仕事をまとめて任せたい方向けです。",
  },
];

export function Outsourcing() {
  return (
    <section id="outsourcing" className="border-b border-line bg-surface">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-20">
        <SectionHead
          eyebrow="Outsourcing ／ 業務委託"
          title="経理と営業は、任せてしまえばいい"
          lead="一人で経営していると、本業のほかに経理も営業も自分でやらなければなりません。人を雇うほどではないけれど、自分の時間は確実に取られている。そういう仕事を引き受けます。AIを使って効率化するので、人を雇うより断然安く済みます。AI社員を入れる。難しいと感じるなら、外部に任せてしまえばいい。"
        />

        <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05} className="flex flex-col gap-2.5 bg-surface p-6">
              <span className="font-mono text-[0.7rem] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[1rem] font-bold leading-[1.6] text-ink">{s.title}</h3>
              <p className="text-[0.86rem] leading-[1.85] text-muted">{s.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <p className="text-[0.9rem] leading-[1.9] text-muted">
            まずは初回無料の個別相談で、いま困っている仕事を聞かせてください。引き受けられるものをご提案します。
          </p>
          <TrackedLink
            href="/consultation/apply"
            eventName="consultation_click"
            eventParams={{ location: "outsourcing" }}
            className="mt-5 inline-flex rounded-sm bg-brand px-5 py-3 text-[0.9rem] font-bold text-brand-contrast transition-colors hover:bg-brand-ink"
          >
            初回無料の個別相談に申し込む
          </TrackedLink>
        </Reveal>
      </div>
    </section>
  );
}
