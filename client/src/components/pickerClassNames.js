// Shared by Select, DatePicker and TimePicker so the three triggers line up with the text inputs.
export const triggerClassName = ({ isOpen, hasError, size = 'md' }) =>
  `flex w-full items-center justify-between gap-2.5 rounded-[3px] bg-field pl-3.5 pr-3 text-left text-ink ${
    size === 'sm' ? 'h-10 text-sm' : 'h-[46px] text-[15px]'
  } ${isOpen ? 'border-[1.5px] border-ink' : hasError ? 'border border-ember' : 'border border-line hover:border-ink'}`;

export const popoverPanelClassName =
  'absolute left-0 top-[calc(100%+6px)] z-30 rounded border border-ink bg-field shadow-[0_18px_40px_-18px_rgba(26,25,21,0.45)]';
