'use client'

import { useCallback, useEffect } from 'react'

export default function HamburgerNav() {
  const close = useCallback(() => {
    const burger = document.getElementById('burger')
    const mobileNav = document.getElementById('mobile-nav')
    if (!burger || !mobileNav) return
    burger.classList.remove('is-open')
    mobileNav.classList.remove('is-open')
    burger.setAttribute('aria-expanded', 'false')
  }, [])

  useEffect(() => {
    const header = document.querySelector('header')
    if (!header) return

    function handleScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 10)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const burger = document.getElementById('burger')
    const mobileNav = document.getElementById('mobile-nav')
    if (!burger || !mobileNav) return

    function handleBurgerClick(e) {
      e.preventDefault()
      const open = burger.classList.toggle('is-open')
      mobileNav.classList.toggle('is-open', open)
      burger.setAttribute('aria-expanded', String(open))
    }

    burger.addEventListener('click', handleBurgerClick)
    mobileNav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', close)
    )

    return () => {
      burger.removeEventListener('click', handleBurgerClick)
      mobileNav.querySelectorAll('a').forEach((a) =>
        a.removeEventListener('click', close)
      )
    }
  }, [close])

  return null
}
