import { useCallback, useLayoutEffect, useRef, useState } from 'react'

import { getSnapPoints, nearestSnapIndex } from './carousel-navigation'

type Drag = {
  pointerId: number
  x: number
  y: number
  left: number
}

export const useCarousel = (slideCount: number) => {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const suppressClick = useRef(false)
  const pending = useRef<number | null>(null)
  const settledIndex = useRef(0)
  const snaps = useRef([0])
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [position, setPosition] = useState<number | null>(null)

  const sync = useCallback((track: HTMLElement, announce: boolean) => {
    const index = nearestSnapIndex(snaps.current, track.scrollLeft)
    pending.current = null
    setCanScrollPrev(index > 0)
    setCanScrollNext(index < snaps.current.length - 1)
    if (index !== settledIndex.current || !announce) setPosition(announce ? index + 1 : null)
    settledIndex.current = index
  }, [])

  useLayoutEffect(() => {
    const track = ref.current
    if (!track) return

    const resize = () => {
      const starts = Array.from(track.children, (slide) => slide.getBoundingClientRect().left)
      snaps.current = getSnapPoints(starts, track.scrollWidth - track.clientWidth)
      sync(track, false)
    }
    resize()
    if (slideCount < 2) return
    const settle = () => {
      if (!track.hasAttribute('data-dragging')) sync(track, true)
    }
    let timer: number
    const debounce = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(settle, 120)
    }
    if ('onscrollend' in Element.prototype) track.addEventListener('scrollend', settle)
    else track.addEventListener('scroll', debounce)

    const observer = new ResizeObserver(resize)
    observer.observe(track)
    if (track.firstElementChild) observer.observe(track.firstElementChild)

    return () => {
      window.clearTimeout(timer)
      track.removeEventListener('scroll', debounce)
      track.removeEventListener('scrollend', settle)
      observer.disconnect()
    }
  }, [slideCount, sync])

  const step = (direction: -1 | 1) => {
    const track = ref.current
    if (!track) return
    const index = pending.current ?? nearestSnapIndex(snaps.current, track.scrollLeft)
    const left = snaps.current[index + direction]
    if (left === undefined) return
    pending.current = index + direction
    track.scrollTo({ left })
  }

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    suppressClick.current = false
    pending.current = null
    const target = event.target
    if (
      event.pointerType !== 'mouse' ||
      event.button !== 0 ||
      !(target instanceof Element) ||
      !event.currentTarget.contains(target) ||
      target.closest('button, input, select, textarea, [contenteditable]') ||
      !(canScrollPrev || canScrollNext)
    )
      return

    target.setPointerCapture(event.pointerId)
    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: event.currentTarget.scrollLeft,
    }
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = drag.current
    if (!start || start.pointerId !== event.pointerId) return
    const delta = start.x - event.clientX
    const track = event.currentTarget
    if (!suppressClick.current) {
      if (Math.hypot(delta, event.clientY - start.y) < 5) return
      suppressClick.current = true
      track.dataset.dragging = ''
    }
    track.scrollLeft = start.left + delta
  }

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return
    drag.current = null
    const track = event.currentTarget
    if (!suppressClick.current) return
    const left = snaps.current[nearestSnapIndex(snaps.current, track.scrollLeft)]
    delete track.dataset.dragging
    if (Math.abs(track.scrollLeft - left) <= 1) sync(track, true)
    else track.scrollTo({ left })
  }

  const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!suppressClick.current || event.detail === 0) return
    event.preventDefault()
    event.stopPropagation()
    suppressClick.current = false
  }

  return {
    trackProps: {
      ref,
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onLostPointerCapture: endDrag,
      onPointerCancel: endDrag,
      onDragStart: (event: React.DragEvent<HTMLDivElement>) => event.preventDefault(),
      onClickCapture,
    },
    canScrollPrev,
    canScrollNext,
    scrollPrev: () => step(-1),
    scrollNext: () => step(1),
    position,
  }
}
