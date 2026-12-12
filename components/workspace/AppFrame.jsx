"use client";

import { useState } from "react";
import NextLink from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { AppShell } from "@astryxdesign/core/AppShell";
import {
  SideNav,
  SideNavCollapseButton,
  SideNavHeading,
  SideNavItem,
  SideNavSection,
} from "@astryxdesign/core/SideNav";
import { NavIcon } from "@astryxdesign/core/NavIcon";
import { Icon } from "@astryxdesign/core/Icon";
import { Badge } from "@astryxdesign/core/Badge";
import { Text } from "@astryxdesign/core/Text";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Divider } from "@astryxdesign/core/Divider";
import { Breadcrumbs, BreadcrumbItem } from "@astryxdesign/core/Breadcrumbs";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { Squares2X2Icon, PlayCircleIcon, CheckCircleIcon, SignalIcon, ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/outline";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Avatar } from "@astryxdesign/core/Avatar";
import { signOut, useSession } from "@/lib/auth-client";
import { Squares2X2Icon as Squares2X2Solid, CheckCircleIcon as CheckCircleSolid, SignalIcon as SignalSolid } from "@heroicons/react/24/solid";
import { themes, defaultThemeSlug, themeModes } from "@/astryx-themes";
import { CHANNEL_ICONS } from "./channelIcons";
import dynamic from "next/dynamic";

// Smooth scrolling only matters in the browser: load it after the page, off the server render
const SmoothScroll = dynamic(() => import("./SmoothScroll"), { ssr: false });
import Preloader from "./Preloader";

const PAGE_NAMES = { "/made-today": "Made today", "/idevicehelp": "iDeviceHelp tracker" };

const tabHref = (slug, tab) => `/${slug}?tab=${encodeURIComponent(tab)}`;

/** Where the user is: channel slug and tab name, with the channel's first tab as the default. */
function useLocation(nav) {
  const pathname = usePathname();
  const params = useSearchParams();
  const slug = pathname.split("/")[1] || "";
  const channel = nav.find((c) => c.slug === slug) || null;
  const tab = channel ? params.get("tab") || channel.tabs[0]?.name : null;
  return { pathname, channel, tab };
}

// The frame around every page: gothic theme, a sidebar that folds to an icon rail
// (channels as groups, their devices and trend tabs nested inside), and a quiet top bar.
export default function AppFrame({ nav, children }) {
  const { pathname, channel, tab } = useLocation(nav);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const isPhone = useMediaQuery("(max-width: 767px)");
  const collapsible = { isCollapsed, onCollapsedChange: setIsCollapsed, hasButton: false };
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;
  const leave = async () => {
    await signOut();
    router.replace("/sign-in");
    router.refresh();
  };

  const sideNav = (
    <SideNav
      collapsible={collapsible}
      header={
        <SideNavHeading
          heading="YT Plan"
          subheading="Xpro IT"
          headingHref="/"
          icon={<NavIcon icon={<Icon icon={PlayCircleIcon} size="sm" />} />}
        />
      }
      footer={
        user ? (
          <HStack gap={2} vAlign="center" hAlign="between" width="100%">
            {!isCollapsed && (
              <HStack gap={2} vAlign="center">
                <Avatar name={user.name} size="sm" />
                <VStack gap={0}>
                  <Text type="label" maxLines={1}>
                    {user.name}
                  </Text>
                  <Text type="supporting" color="secondary" maxLines={1}>
                    {user.email}
                  </Text>
                </VStack>
              </HStack>
            )}
            <IconButton icon={<Icon icon={ArrowRightStartOnRectangleIcon} size="sm" />} label="Sign out" variant="ghost" size="sm" onClick={leave} />
          </HStack>
        ) : undefined
      }
    >
      <SideNavSection title="Workspace" isHeaderHidden>
        <SideNavItem
          label="Overview"
          href="/"
          icon={Squares2X2Icon}
          selectedIcon={Squares2X2Solid}
          isSelected={pathname === "/"}
        />
        <SideNavItem
          label="Made today"
          href="/made-today"
          icon={CheckCircleIcon}
          selectedIcon={CheckCircleSolid}
          isSelected={pathname === "/made-today"}
        />
        <SideNavItem
          label="iDeviceHelp tracker"
          href="/idevicehelp"
          icon={SignalIcon}
          selectedIcon={SignalSolid}
          isSelected={pathname === "/idevicehelp"}
        />
      </SideNavSection>
      <SideNavSection title="Channels">
        {nav.map((c) => (
          <SideNavItem
            key={c.slug}
            label={c.name}
            href={`/${c.slug}`}
            icon={CHANNEL_ICONS[c.slug]}
            isSelected={channel?.slug === c.slug && isCollapsed}
            collapsible={{ defaultIsCollapsed: channel?.slug !== c.slug }}
          >
            {c.tabs.map((t) => (
              <SideNavItem
                key={t.name}
                label={t.name}
                size="sm"
                href={tabHref(c.slug, t.name)}
                isSelected={channel?.slug === c.slug && tab === t.name}
              />
            ))}
          </SideNavItem>
        ))}
      </SideNavSection>
    </SideNav>
  );

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? "system"}>
      <LinkProvider component={NextLink}>
        <MotionConfig reducedMotion="user">
          <Preloader />
          {pathname === "/sign-in" ? (
            children
          ) : (
          <>
          <SmoothScroll />
          <AppShell height="auto" variant="elevated" contentPadding={0} sideNav={sideNav}>
            <VStack gap={0} data-app-main="">
              <HStack gap={3} vAlign="center" paddingInline={6} paddingBlock={3}>
                {!isPhone && (
                  <HStack data-nav-toggle="">
                    <SideNavCollapseButton collapsible={collapsible} size="sm" />
                  </HStack>
                )}
                {!isPhone && <Divider orientation="vertical" />}
                <Breadcrumbs variant="supporting">
                  {channel ? (
                    <>
                      <BreadcrumbItem href={`/${channel.slug}`}>{channel.name}</BreadcrumbItem>
                      <BreadcrumbItem>{tab}</BreadcrumbItem>
                    </>
                  ) : (
                    <BreadcrumbItem>{PAGE_NAMES[pathname] || "Overview"}</BreadcrumbItem>
                  )}
                </Breadcrumbs>
              </HStack>
              <Divider />
              <VStack gap={0} padding={8} data-app-content="">
                {children}
              </VStack>
            </VStack>
          </AppShell>
          </>
          )}
        </MotionConfig>
      </LinkProvider>
    </Theme>
  );
}
