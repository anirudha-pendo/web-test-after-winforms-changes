"use client";

import { useEffect } from "react";

type PendoIdentifyProps = {
  user: {
    id: string;
    email: string;
    name: string;
    emailVerified: boolean;
    createdAt: string;
    updatedAt: string;
  };
  organization: {
    id: string;
    name: string;
    slug: string;
    createdAt: string;
  };
};

export function PendoIdentify({ user, organization }: PendoIdentifyProps) {
  const {
    id: visitorId,
    email,
    name: fullName,
    emailVerified,
    createdAt: userCreatedAt,
    updatedAt: userUpdatedAt,
  } = user;
  const {
    id: accountId,
    name: accountName,
    slug: accountSlug,
    createdAt: accountCreatedAt,
  } = organization;

  useEffect(() => {
    pendo.identify({
      visitor: {
        id: visitorId,
        email,
        full_name: fullName,
        emailVerified,
        createdAt: userCreatedAt,
        updatedAt: userUpdatedAt,
        accountId,
      },
      account: {
        id: accountId,
        name: accountName,
        slug: accountSlug,
        createdAt: accountCreatedAt,
      },
    });
  }, [
    visitorId,
    email,
    fullName,
    emailVerified,
    userCreatedAt,
    userUpdatedAt,
    accountId,
    accountName,
    accountSlug,
    accountCreatedAt,
  ]);

  return null;
}
