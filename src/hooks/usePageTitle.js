import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const titles = {
  '/': 'Ian Carl Sarmiento | Executive Assistant',
  '/skills': 'Skills | Ian Carl Sarmiento',
  '/contact': 'Contact | Ian Carl Sarmiento',
  '/works': 'Works | Ian Carl Sarmiento',
}

export default function usePageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = titles[pathname] || titles['/']
  }, [pathname])
}