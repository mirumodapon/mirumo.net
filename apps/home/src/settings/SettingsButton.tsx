import { AcButton } from '@mirumo/arcade-ui'

export function SettingsButton({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="ac:group ac:ml-auto ac:flex ac:md:fixed ac:md:right-0 ac:md:bottom-0 ac:md:z-[110] ac:md:grid ac:md:size-24 ac:md:place-items-center">
      <AcButton
        variant="ghost"
        prefix="settings"
        aria-label="SETTINGS"
        title="SETTINGS"
        onClick={onOpen}
        className="ac:transition-opacity ac:md:opacity-0 ac:group-hover:opacity-100 ac:focus-visible:opacity-100 ac:[@media(hover:none)]:opacity-100"
      />
    </div>
  )
}
