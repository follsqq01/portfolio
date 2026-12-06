import type { Metadata } from 'next';
import {LanguageProvider} from '../components/language';
import {SoundProvider} from '../components/sound-provider';
import './fonts.css';
import './globals.css';

const metrikaId = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
const metrikaCounter = metrikaId && /^\d+$/.test(metrikaId) ? metrikaId : null;

export const metadata: Metadata = {
  title: 'Ruslan Melkumyan — Designer',
  description: 'Multimedia design, branding and digital products. Portfolio of Ruslan Melkumyan.',
  icons: { icon: { url: '/favicon.svg?v=star', type: 'image/svg+xml', sizes: 'any' } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {metrikaCounter && (
        <head>
          <script
            id="yandex-metrika"
            dangerouslySetInnerHTML={{ __html: `
              (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j=0; j<document.scripts.length; j++) {
                  if (document.scripts[j].src===r) return;
                }
                k=e.createElement(t); a=e.getElementsByTagName(t)[0];
                k.async=1; k.src=r; a.parentNode.insertBefore(k,a);
              })(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=${metrikaCounter}','ym');
              ym(${metrikaCounter},'init',{
                ssr:true, webvisor:true, clickmap:true, ecommerce:'dataLayer',
                referrer:document.referrer, url:location.href,
                accurateTrackBounce:true, trackLinks:true
              });
            ` }}
          />
        </head>
      )}
      <body>
        {metrikaCounter && (
          <noscript
            dangerouslySetInnerHTML={{
              __html: `<div><img src="https://mc.yandex.ru/watch/${metrikaCounter}" style="position:absolute;left:-9999px" alt="" /></div>`,
            }}
          />
        )}
        <LanguageProvider>
          <SoundProvider>{children}</SoundProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
