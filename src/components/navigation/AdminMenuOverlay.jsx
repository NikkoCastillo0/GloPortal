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
 * Controlled admin menu shell. Supply functional menu content as children.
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
        <Dialog.Backdrop className="fixed inset-0 z-[90] bg-black/40" />

        <Dialog.Popup
          id={id ?? generatedId}
          aria-describedby={undefined}
          className="fixed right-4 top-4 z-[100] w-72 rounded-2xl bg-white p-6 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <Dialog.Title className="text-xl font-bold text-black">
              Menu
            </Dialog.Title>

            <Dialog.Close
              aria-label="Close admin menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-3xl leading-none text-black transition hover:bg-gray-100 hover:text-gray-600"
            >
              &times;
            </Dialog.Close>
          </div>

          <nav
            aria-label="Admin navigation"
            className="
              mt-6 flex flex-col gap-2 text-lg
              [&>a]:flex
              [&>a]:w-full
              [&>a]:items-center
              [&>a]:gap-3
              [&>a]:rounded-lg
              [&>a]:px-4
              [&>a]:py-3
              [&>a]:text-left
              [&>a]:font-semibold
              [&>a]:text-black
              [&>a]:no-underline
              [&>a]:transition
              [&>a:hover]:bg-gray-100
            "
          >
            {children ??
              menuItems.map(({ label, icon, href }) => (
                <a key={label} href={href} onClick={onClose}>
                  <img src={icon} alt="" className="size-5 shrink-0" />
                  <span className="min-w-0 flex-1">{label}</span>
                  <img src={chevronIcon} alt="" className="size-4.5 shrink-0" />
                </a>
              ))}
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}