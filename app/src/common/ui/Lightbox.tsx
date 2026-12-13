import { useMemo } from 'react'
import { useIntlayer } from 'react-intlayer'
import ReactLightbox from 'yet-another-react-lightbox'
import Counter from 'yet-another-react-lightbox/plugins/counter'

import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/counter.css'

export type LightboxImage = {
  src: string
  alt?: string
  width?: number
  height?: number
}

interface LightboxProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  images: LightboxImage[]
  index: number
  onIndexChange: (index: number) => void
  label?: string
  className?: string
}

export const Lightbox = ({
  open,
  onOpenChange,
  images,
  index,
  onIndexChange,
  label,
  className,
}: LightboxProps) => {
  const shared = useIntlayer('shared')
  const ui = useIntlayer('common-ui')
  const resolvedLabel = label ?? ui.imageGallery.value
  const isOpen = open && images.length > 0
  const safeIndex = Math.min(Math.max(index, 0), Math.max(images.length - 1, 0))
  const slides = useMemo(
    () => images.map((image) => ({ ...image, alt: image.alt ?? resolvedLabel })),
    [images, resolvedLabel],
  )

  return (
    <ReactLightbox
      open={isOpen}
      close={() => onOpenChange(false)}
      index={safeIndex}
      slides={slides}
      className={className}
      plugins={[Counter]}
      noScroll={{ disabled: true }}
      carousel={{ finite: images.length <= 1 }}
      controller={{ closeOnBackdropClick: true }}
      labels={{
        Lightbox: resolvedLabel,
        'Photo gallery': resolvedLabel,
        Slide: ui.lightboxSlide.value,
        Carousel: ui.lightboxCarousel.value,
        '{index} of {total}': String(ui.imageOf({ current: '{index}', total: '{total}' })),
        Close: shared.close.value,
        Previous: ui.previousImage.value,
        Next: ui.nextImage.value,
      }}
      on={{ view: ({ index: nextIndex }) => nextIndex !== safeIndex && onIndexChange(nextIndex) }}
      render={images.length <= 1 ? { buttonPrev: () => null, buttonNext: () => null } : {}}
      styles={{ container: { backgroundColor: 'rgba(0, 0, 0, 0.92)' } }}
      portal={{
        container: {
          'aria-description':
            images.length > 1 ? ui.lightboxHelpMultiple.value : ui.lightboxHelpSingle.value,
        },
      }}
    />
  )
}
