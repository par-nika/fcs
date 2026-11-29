import { signOut } from "@/app/auth/actions";

type SignOutButtonProps = {
  className?: string;
};

export default function SignOutButton({ className }: SignOutButtonProps) {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className={
          className ??
          // Matches <Button variant="secondary">.
          "inline-flex min-h-11 items-center justify-center border border-navy px-6 py-3.5 text-[15px] font-bold leading-none text-navy transition-colors hover:border-blue hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
        }
      >
        Sign out
      </button>
    </form>
  );
}
