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
          "rounded-lg border border-[#171352]/30 px-5 py-3 font-bold text-[#171352] hover:border-[#1800ad] hover:text-[#1800ad]"
        }
      >
        Sign out
      </button>
    </form>
  );
}
