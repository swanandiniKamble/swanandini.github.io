// hooks/useScrollReveal.js
// ==========================================
// A CUSTOM HOOK — one of the most important
// React patterns to understand.
//
// WHAT IS A HOOK?
// A hook is a function that starts with "use"
// and lets you tap into React features like
// state and side effects from any component.
//
// WHAT DOES THIS HOOK DO?
// It watches whether an element has entered
// the viewport (the visible part of the screen).
// When it does, it triggers an animation.
//
// This uses the browser's IntersectionObserver API
// wrapped in a clean React interface.
// ==========================================

import { useEffect, useRef, useState } from 'react'

// The hook returns [ref, isVisible]
// ref → attach to any DOM element
// isVisible → true once that element scrolls into view
export function useScrollReveal(options = {}) {
  // useRef creates a reference to a DOM element
  // Without this, we can't tell the browser WHICH element to observe
  const ref = useRef(null)

  // useState tracks whether the element is visible
  // Starts as false — not visible yet
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // IntersectionObserver is a browser API that fires a callback
    // when an element enters or exits the viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        // entry.isIntersecting = true means element is visible
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Once visible, stop observing (we only want to animate once)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: options.threshold || 0.15, // Trigger when 15% is visible
        rootMargin: options.rootMargin || '0px',
      }
    )

    // ref.current is the actual DOM element
    const el = ref.current
    if (el) observer.observe(el)

    // Cleanup — when component unmounts, stop observing
    // This prevents memory leaks
    return () => {
      if (el) observer.unobserve(el)
    }
  }, [options.threshold, options.rootMargin])

  return [ref, isVisible]
}
