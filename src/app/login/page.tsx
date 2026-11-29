import LoginForm from "./LoginForm";

// Messages for the query strings set by /auth/confirm.
function getNotice(params: Record<string, string | string[] | undefined>) {
  if (params.confirmed) {
    return "Your email is confirmed. Please sign in to continue.";
  }

  if (params.error === "confirmation") {
    return "That confirmation link didn't work or has expired. Try signing in. If that doesn't work, register again.";
  }

  return undefined;
}

export default async function LoginPage(props: PageProps<"/login">) {
  const params = await props.searchParams;

  return <LoginForm notice={getNotice(params)} />;
}
