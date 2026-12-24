export type ButtonVariant = 'white' | 'dark'

const variants = {
  white:
    'gap-2 px-3 py-2 min-h-9 rounded-lg text-sm font-medium leading-4 tracking-[.2px] bg-mist text-[#303032] shadow-[0_0_0_2px_#0008,0_0_14px_#ffffff30,inset_0_-1px_.4px_#0003,inset_0_1px_.4px_white] hover:bg-white',
  dark: 'gap-3 p-3 pr-4 rounded-panel text-left bg-black/20 backdrop-blur-[10px] shadow-[0_0_0_1px_#ffffff1a,0_0_16px_#ff510024,0_0_48px_6px_#ff51001f] hover:bg-[#211611aa]',
}
export function useButton(props: { variant: ButtonVariant; href?: string }) {
  return computed(() => ({
    is: props.href ? 'a' : 'button',
    attrs: props.href ? { href: props.href } : { type: 'button' },
    classes: [
      'relative inline-flex max-w-full items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-5 disabled:opacity-50 disabled:cursor-not-allowed motion-safe:transition motion-safe:duration-250 motion-safe:active:scale-98',
      variants[props.variant],
    ],
  }))
}
