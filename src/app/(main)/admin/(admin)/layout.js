import { getSession } from "@/app/api/auth/auth";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export default async function Layout({ children }) {
  const session = await getSession();
  return (
    <section className=" flex flex-col justify-end items-center bg-black/55">
      {session && session.role === 34 && (
        <div className="flex gap-2 h-[180px] mb-5">
          <div className=" flex flex-col items-center justify-end ">
            <Link href="/admin" className="mil-mini-button mil-up">
              <ArrowLeftIcon className="h-5 w-5" />
            </Link>
          </div>
          <div className=" flex flex-col items-center justify-end ">
            <Link
              href="/admin/checklist"
              className="mil-mini-button text-sm mil-up p-1"
            >
              Spravovať checklist
            </Link>
          </div>
          <div className=" flex flex-col items-center justify-end ">
            <Link
              href="/admin/users"
              className="mil-mini-button text-sm mil-up p-1"
            >
              Použivatelia
            </Link>
          </div>
        </div>
      )}
      {children}
    </section>
  );
}
