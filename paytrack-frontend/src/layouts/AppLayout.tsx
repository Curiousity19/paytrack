import AppSidebar from "@/components/common/AppSidebar"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import React from "react"
import { Outlet } from "react-router"

const AppLayout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="m-2 flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 flex h-14 w-full shrink-0 items-center gap-2 p-2">
            <SidebarTrigger className="rounded-lg dark:hover:bg-accent/50" />
            <Separator
              orientation="vertical"
              className="h-6 data-vertical:self-center"
            />
            <div>Breadcrumb</div>
          </header>
          <Separator />

          <main className="flex-1 p-4">
            <Outlet />
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default AppLayout
