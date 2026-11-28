import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WindLab — Engineering Workspace",
  description: "Wind turbine engineering workspace",
};

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
