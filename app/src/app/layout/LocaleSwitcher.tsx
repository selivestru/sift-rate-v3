import { useIntlayer } from 'react-intlayer'
import { ChevronDown, Globe } from 'reicon-react'

import EnFlag from '~/common/assets/icons/en.svg?react'
import RuFlag from '~/common/assets/icons/ru.svg?react'
import UkFlag from '~/common/assets/icons/uk.svg?react'
import { LOCALES, LOCALE_NATIVE_NAMES, useAppLocale, type AppLocale } from '~/common/i18n'
import { Button } from '~/common/ui/Button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '~/common/ui/DropdownMenu'

const flagIcon: Record<AppLocale, React.JSX.Element> = {
  en: <EnFlag />,
  uk: <UkFlag />,
  ru: <RuFlag />,
}

export const LocaleSwitcher = () => {
  const { locale, setLocale } = useAppLocale()
  const content = useIntlayer('profile-locale-switcher')

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="secondary"
            className="text-secondary-foreground"
            aria-label={`${content.languageLabel.value}: ${LOCALE_NATIVE_NAMES[locale]}`}
          >
            <Globe aria-hidden="true" className="text-muted-foreground" />
            <span className="sm:hidden">{locale.toUpperCase()}</span>
            <span className="hidden sm:inline">{LOCALE_NATIVE_NAMES[locale]}</span>
            <ChevronDown aria-hidden="true" className="text-muted-foreground size-3.5" />
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-48 p-1.5">
        <div className="text-muted-foreground px-3 pt-2 pb-1.5 text-xs">
          {content.languageGroupLabel}
        </div>
        <DropdownMenuRadioGroup
          aria-label={content.languageGroupLabel.value}
          value={locale}
          onValueChange={setLocale}
        >
          {LOCALES.map((option) => {
            const selected = locale === option
            return (
              <DropdownMenuRadioItem
                key={option}
                value={option}
                className={selected ? 'bg-accent text-accent-foreground font-medium' : undefined}
                aria-label={`${LOCALE_NATIVE_NAMES[option]}${selected ? content.selectedSuffix.value : ''}`}
              >
                {flagIcon[option]}
                {LOCALE_NATIVE_NAMES[option]}
              </DropdownMenuRadioItem>
            )
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
