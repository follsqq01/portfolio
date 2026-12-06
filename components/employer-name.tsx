'use client';

import { Popover } from '@base-ui/react/popover';
import { useLanguage } from './language';
import { OptimizedImage } from './optimized-image';

export function EmployerName({ employer }: { employer: 'omega' | 'briket' }) {
  const { t } = useLanguage();
  const isBriket = employer === 'briket';
  const name = isBriket ? t('БРИКЕТ МАРКЕТ', 'BRIKET MARKET') : 'OMEGA EVENTS';

  return (
    <Popover.Root>
      <Popover.Trigger className="employer-trigger" openOnHover delay={90} closeDelay={100}>
        {name}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          className="employer-positioner"
          side="top"
          align="start"
          sideOffset={10}
          collisionPadding={14}
          collisionAvoidance={{ side: 'flip', align: 'shift', fallbackAxisSide: 'none' }}
        >
          <Popover.Popup className="employer-card">
            <Popover.Arrow className="employer-card-arrow" />
            <Popover.Title className="sr-only">{name}</Popover.Title>
            <div className={isBriket ? 'employer-visual employer-visual-briket' : 'employer-visual'}>
              <OptimizedImage
                src={isBriket ? '/media/employers/briket-market.svg' : '/media/employers/omega-events.webp'}
                alt={isBriket ? '' : t('Площадка OMEGA EVENTS', 'OMEGA EVENTS venue')}
                width={isBriket ? 661 : 960}
                height={isBriket ? 306 : 662}
              />
            </div>
            <div className="employer-card-copy">
              <Popover.Description>
                {isBriket
                  ? t(
                      'Брикет Маркет — фуд-корт и многофункциональное пространство на пятом этаже универмага «Цветной». Здесь проходят ярмарки, свопы, лекции, мастер-классы, вечеринки и концерты.',
                      'Briket Market is a food court and cultural space on the fifth floor of the Tsvetnoy department store. It hosts markets, swaps, talks, workshops, parties and concerts.',
                    )
                  : t(
                      'Ивент-агентство, которое организует и проводит мероприятия разного масштаба и формата.',
                      'An event agency that plans and runs events of different sizes and formats.',
                    )}
              </Popover.Description>
              {!isBriket && (
                <p className="employer-card-clients">
                  {t(
                    'Среди клиентов — Яндекс, Forbes, телеканал «Пятница!», «Читай-город» и другие.',
                    'Clients include Yandex, Forbes, Friday! TV and Chitai-Gorod.',
                  )}
                </p>
              )}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function EmployerNames() {
  const { t } = useLanguage();

  return (
    <>
      <EmployerName employer="omega" />
      {t(' и\u00a0', ' and ')}
      <EmployerName employer="briket" />
    </>
  );
}
