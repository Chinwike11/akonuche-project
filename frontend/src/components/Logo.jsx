export default function Logo({ light }) {
  return (
    <span className="tw-inline-flex tw-items-center tw-gap-2 tw-text-2xl tw-font-extrabold display">
      <span className="tw-grid tw-place-items-center tw-w-9 tw-h-9 tw-rounded-xl tw-bg-gradient-to-br tw-from-blue-500 tw-to-blue-800 tw-text-white">A</span>
      <span className={light ? 'tw-text-white' : ''}>Akonuche</span>
    </span>
  )
}
