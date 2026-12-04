const Chip = ({ label }: { label: string }) => (
  <span className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-700 dark:bg-gray-100">
    {label}
  </span>
);

export default Chip;
