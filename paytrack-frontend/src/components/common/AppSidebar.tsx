import React from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { HandCoins, House, Users } from "lucide-react"
import { Link, useLocation } from "react-router"
import { Separator } from "../ui/separator"

const AppSidebar = () => {
  const { pathname } = useLocation()

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader className="group-data-[collapsible=icon]:py-4!">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link to="/" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <HandCoins className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate font-semibold">PayTrack</span>
                <span className="truncate text-xs text-muted-foreground">
                  Workspace
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <Separator />
      <SidebarContent>
        <SidebarGroup className="gap-1 group-data-[collapsible=icon]:gap-2!">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                render={<Link to="/dashboard" />}
                className="group-data-[collapsible=icon]:p-1! dark:data-active:bg-primary dark:data-active:text-muted"
                isActive={pathname === "/dashboard"}
              >
                <House className="size-6!" />
                <span className="truncate font-semibold group-data-[collapsible=icon]:hidden">
                  Dashboard
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                render={<Link to="/debitur" />}
                className="group-data-[collapsible=icon]:p-1! dark:data-active:bg-primary dark:data-active:text-muted"
                isActive={pathname === "/debitur"}
              >
                <Users className="size-6!" />
                <span className="truncate font-semibold group-data-[collapsible=icon]:hidden">
                  Debitur
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}

export default AppSidebar
