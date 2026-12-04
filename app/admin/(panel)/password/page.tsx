import PasswordForm from "@/components/admin/PasswordForm";
import { PageTitle } from "@/components/admin/ui";

export default function Password() {
  return (
    <>
      <PageTitle title="Password" text="Change the admin password." />
      <PasswordForm />
    </>
  );
}
