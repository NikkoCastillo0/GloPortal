import { useId } from "react";
import { Dialog } from "@base-ui/react/dialog";
import dashboardIcon from "../../assets/navigation/admin-menu/layout-dashboard.svg";
import appointmentsIcon from "../../assets/navigation/admin-menu/calendar-days.svg";
import customersIcon from "../../assets/navigation/admin-menu/users.svg";
import signOutIcon from "../../assets/navigation/admin-menu/log-out.svg";
import chevronIcon from "../../assets/navigation/admin-menu/chevron-right.svg";

const menuItems = [
  { label: "Dashboard", icon: dashboardIcon, href: "/adminportal" },
  { label: "Appointments", icon: appointmentsIcon, href: "/viewappointments" },
  { label: "Customers", icon: customersIcon, href: "/viewcustomers" },
  { label: "Sign out", icon: signOutIcon, href: "#" },
];

/**
 * GP-263 visual shell only. The parent controls visibility. Header selection,
 * dismissal, logout, and destination wiring belong to GP-35/211/212/213.
 * Supply functional menu content as children when those integrations are ready.
 */
export default function AdminMenuOverlay({ isOpen, onClose, id, children }) {
  const generatedId = useId();

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-90 bg-black/40" />
        <Dialog.Popup
          id={id ?? generatedId}
          aria-describedby={undefined}
          className="
            fixed right-0 top-0 z-100 flex h-dvh w-83w-full
            flex-col gap-6 overflow-y-auto overscroll-contain rounded-l-[24px]
            bg-white p-6.5 pt-6 pr-5.5 font-sans
            text-[#242424] shadow-[-10px_0_30px_rgba(0,0,0,0.19)] outline-none
            focus-visible:[outline:2px_solid_#242424] focus-visible:-outline-offset-4
            md:right-4 md:top-4 md:box-border md:h-auto
            md:max-h-[calc(100dvh-32px)] md:w-72
            md:max-w-[calc(100vw-32px)] md:gap-0
            md:rounded-2xl md:p-6 md:shadow-2xl
          "
        >
          <div className="relative h-14.75 shrink-0 md:h-19.25">
            <Dialog.Title className="text-[34px] font-bold leading-10.25 md:text-[64px] md:font-semibold md:leading-19.25">
              Menu
            </Dialog.Title>
            <p className="mt-0.75 text-xs leading-3.75 tracking-[0.96px] text-[#717171] uppercase md:hidden">
              Admin
            </p>
            <Dialog.Close
              aria-label={`Close ${menuLabel.toLowerCase()} menu`}
              className="
                absolute right-0 top-1.5 flex h-9 w-9 cursor-pointer
                items-center justify-center rounded-full text-3xl leading-none
                text-black transition hover:bg-gray-100 hover:text-gray-600
                focus-visible:outline-2 focus-visible:outline-offset-2
                focus-visible:outline-[#323232]
              "
            >
              &times;
            </Dialog.Close>
          </div>

          <div className="h-px shrink-0 bg-[#cfcfcd] md:hidden" />

          <nav
            aria-label={`${menuLabel} navigation`}
            className="
              flex shrink-0 flex-col gap-1 text-[21px] font-semibold leading-6.25
              [&>:is(a,button)]:rounded-xl [&>:is(a,button)]:px-3
              [&>:is(a,button)]:py-3.75 [&>:is(a,button)]:text-left
              [&>:is(a,button)]:no-underline
              [&>:is(a,button):hover]:bg-[#ececea]
              [&>:is(a,button):focus-visible]:outline-2
              [&>:is(a,button):focus-visible]:-outline-offset-2
              [&>:is(a,button):focus-visible]:outline-[#323232]
              md:mt-6 md:gap-2 md:whitespace-nowrap md:text-lg md:leading-normal
              md:text-black md:[&>:is(a,button)]:rounded-lg
              md:[&>:is(a,button)]:px-4 md:[&>:is(a,button)]:py-3
              md:[&>:is(a,button)]:font-semibold              md:[&>:is(a,button):hover]:bg-gray-100
              [&>div>button]:bg-black
              [&>div>button]:text-white
              [&>div>button:hover]:bg-[#1f1f1f]
            "
          >
            {children}
          </nav>

          <div className="shrink-0 rounded-[18px] bg-[#303030] p-3.5 md:hidden">
            <p className="text-[15px] font-bold leading-4.5 text-white">
              Garage Glo
            </p>
            <p className="mt-1 text-xs leading-3.75 text-[#c9f1f4]">
              Salinas, California
            </p>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
