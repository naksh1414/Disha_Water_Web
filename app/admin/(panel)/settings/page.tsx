import SettingsForm from "@/components/admin/SettingsForm";
import { PageTitle } from "@/components/admin/ui";
import { getSettings } from "@/lib/content/store";

export default async function Settings() {
  return (
    <>
      <PageTitle title="Site settings" text="Change the figures and contact details shown across the website." />
      <SettingsForm initial={await getSettings()} />
    </>
  );
}
