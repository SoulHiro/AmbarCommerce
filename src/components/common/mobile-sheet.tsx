'use client'

import { MenuIcon } from 'lucide-react'
import Link from 'next/link'
import { Button } from '../ui/button'
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet'
import { NAV_CATEGORIES, GENDER_LINKS } from '@/data/navigation'

export function MobileSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Abrir menu">
          <MenuIcon className="h-4 w-4" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-8" aria-label="Menu principal">
          {NAV_CATEGORIES.map(cat => (
            <SheetClose key={cat.href} asChild>
              <Link
                href={cat.href}
                className="py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {cat.label}
              </Link>
            </SheetClose>
          ))}
          <div className="my-3 border-t border-border" />
          {GENDER_LINKS.map(link => (
            <SheetClose key={link.href} asChild>
              <Link
                href={link.href}
                className="py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
