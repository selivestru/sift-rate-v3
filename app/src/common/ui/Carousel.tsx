import { Children, isValidElement, useId } from 'react'
import { useIntlayer } from 'react-intlayer'
import { ArrowLeft, ArrowRight } from 'reicon-react'

import { Button } from '~/common/ui/Button'
import { cn } from '~/common/utils/cn'

import { useCarousel } from './useCarousel'

interface CarouselProps {
  title: string
  headingId?: string
  className?: string
  itemClassName?: string
  children: React.ReactNode
}

const navButtonClassName =
  'size-8 touch-manipulation rounded-full aria-disabled:pointer-events-none aria-disabled:opacity-50'

export const Carousel = ({
  title,
  headingId,
  className,
  itemClassName,
  children,
}: CarouselProps) => {
  const id = useId()
  const trackId = `${id}-track`
  const resolvedHeadingId = headingId ?? `${id}-heading`
  const slides = Children.toArray(children)
  const { trackProps, canScrollPrev, canScrollNext, scrollPrev, scrollNext, position } =
    useCarousel(slides.length)
  const shared = useIntlayer('shared')
  const ui = useIntlayer('common-ui')
  const positionLabel = (current: number) =>
    String(ui.imageOf({ current: String(current), total: String(slides.length) }))
  const hasOverflow = canScrollPrev || canScrollNext

  return (
    <section
      className={cn('min-w-0 max-w-full', className)}
      aria-labelledby={resolvedHeadingId}
      aria-roledescription={shared.carousel.value}
      data-slot="carousel"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id={resolvedHeadingId} className="text-foreground text-lg font-semibold">
          {title}
        </h2>
        {hasOverflow && (
          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              isIconOnly
              isDisabled={!canScrollPrev}
              focusableWhenDisabled
              onClick={scrollPrev}
              aria-controls={trackId}
              className={navButtonClassName}
              data-slot="carousel-previous"
            >
              <ArrowLeft aria-hidden />
              <span className="sr-only">{shared.previousSlide}</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              isIconOnly
              isDisabled={!canScrollNext}
              focusableWhenDisabled
              onClick={scrollNext}
              aria-controls={trackId}
              className={navButtonClassName}
              data-slot="carousel-next"
            >
              <ArrowRight aria-hidden />
              <span className="sr-only">{shared.nextSlide}</span>
            </Button>
          </div>
        )}
      </div>
      <div
        {...trackProps}
        id={trackId}
        data-slot="carousel-content"
        role={hasOverflow ? 'group' : undefined}
        aria-labelledby={hasOverflow ? resolvedHeadingId : undefined}
        tabIndex={hasOverflow ? 0 : undefined}
        className={cn(
          'focus-visible:outline-ring flex max-w-full touch-manipulation snap-x snap-mandatory overflow-x-auto overscroll-x-contain py-2.5 select-none focus-visible:outline-2 focus-visible:-outline-offset-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          hasOverflow && 'cursor-grab',
          'data-[dragging]:cursor-grabbing data-[dragging]:snap-none data-[dragging]:scroll-auto data-[dragging]:[&_*]:cursor-grabbing motion-safe:scroll-smooth',
        )}
      >
        {slides.map((slide, index) => (
          <div
            key={isValidElement(slide) ? slide.key : index}
            role="group"
            aria-roledescription={shared.slide.value}
            aria-label={positionLabel(index + 1)}
            data-slot="carousel-item"
            className={cn('min-w-0 shrink-0 snap-start px-1.5', itemClassName)}
          >
            {slide}
          </div>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {position !== null && positionLabel(position)}
      </p>
    </section>
  )
}
