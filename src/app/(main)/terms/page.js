import { TermsContent } from "@/components/TermsContent";

export const metadata = {
  title: "Zmluvné podmienky – spracovanie údajov | MODERNYDOM",
  description:
    "Podmienky spracovania osobných údajov (meno, telefón, email) pre účely výstavby a služieb súvisiacich so stavbou drevodomov.",
};

export default function Page() {
  return (
    <div>
      <section className=" flex flex-col justify-end items-center bg-black/55  ">
        <TermsContent />
      </section>
    </div>
  );
}
