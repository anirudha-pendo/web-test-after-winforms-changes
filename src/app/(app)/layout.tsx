import { headers } from "next/headers";

import { PendoIdentify } from "@/components/analytics/pendo-identify";
import { AppShell } from "@/components/layout/app-shell";
import { ensureUserOrganization } from "@/lib/organizations";
import { requireSession } from "@/lib/session";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireSession();
  const requestHeaders = await headers();
  const organization = await ensureUserOrganization(session, requestHeaders);

  return (
    <>
      <PendoIdentify
        user={{
          id: session.user.id,
          email: session.user.email,
          name: session.user.name,
          emailVerified: session.user.emailVerified,
          createdAt: new Date(session.user.createdAt).toISOString(),
          updatedAt: new Date(session.user.updatedAt).toISOString(),
        }}
        organization={{
          id: organization.id,
          name: organization.name,
          slug: organization.slug,
          createdAt: new Date(organization.createdAt).toISOString(),
        }}
      />
      <AppShell user={session.user} organization={organization}>
        {children}
      </AppShell>
    </>
  );
}
