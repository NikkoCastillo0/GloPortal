import { useId } from 'react'
import { Dialog } from '@base-ui/react/dialog'

/**
 * Controlled customer menu shell. Supply links/actions as children; the parent
 * owns navigation, authentication, and whether a close request changes isOpen.
 */
export default function CustomerMenuOverlay({
  isOpen,
  onClose,
  children,
  id,
  returnFocusRef,
  menuLabel = 'Customer',
}) {
  const generatedId = useId()

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[90] bg-black/40" />

        <Dialog.Popup
          id={id ?? generatedId}
          finalFocus={returnFocusRef}
          aria-describedby={undefined}
          className="fixed right-4 top-4 z-[100] w-72 rounded-2xl bg-white p-6 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <Dialog.Title className="text-xl font-bold text-black">
              Menu
            </Dialog.Title>

            <Dialog.Close
              aria-label={`Close ${menuLabel.toLowerCase()} menu`}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-3xl leading-none text-black transition hover:bg-gray-100 hover:text-gray-600"
            >
              &times;
            </Dialog.Close>
          </div>

          <nav
            aria-label={`${menuLabel} navigation`}
            className="
              mt-6 flex flex-col gap-2 text-lg
              [&>a]:rounded-lg
              [&>a]:px-4
              [&>a]:py-3
              [&>a]:font-semibold
              [&>a]:text-black
              [&>a]:no-underline
              [&>a]:transition
              [&>a:hover]:bg-gray-100
            "
          >
            {children}
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}