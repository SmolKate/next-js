import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";
import Link from "next/link"

export function HeaderLayout(props: {children: React.ReactElement}) {
  const { status, data } = useSession();
  const isAuth = status !== "unauthenticated"

  return (
    <>
      <div className="flex flex-row justify-between py-6 items-center">
        <div className="font-bold">Result School</div>
        {isAuth ? (
          <div className="flex flex-row gap-4 items-center">
            {data?.user.name}
            <button
              className="h-10 px-6 font-semibold text-slate-900 align-middle leading-10"
              onClick={() => signOut()}
            >
              Выйти
            </button>
            <Link
              href='/events/create'
              className="h-10 px-6 font-semibold rounded-md bg-green-700 text-white leading-10"
            >
              Создать событие
            </Link>
          </div>
        ) : (
          <Link
            href='/api/auth/signin'
            className="h-10 px-6 font-semibold text-slate-900 align-middle leading-10"
          >
            Войти
          </Link>
        )}
      </div>
      <main>{props.children}</main>
    </>
  )
}