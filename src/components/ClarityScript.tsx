'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { setTag } from '@/lib/track';

// Microsoft Clarity (heatmaps, session recordings, UX signals for the SEO
// autopilot). Rendered only on production builds; never on the Tina admin.
const CLARITY_PROJECT_ID = 'yykkk76y86';

export function ClarityScript() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    let landing = pathname;
    try {
      landing = sessionStorage.getItem('rr_landing') || pathname;
      sessionStorage.setItem('rr_landing', landing);
    } catch {
      // storage may be blocked; fall back to the current path
    }
    setTag('landing_page', landing);
    setTag('page_type', pathname.startsWith('/blog/') ? 'blog_post' : 'site');
  }, [pathname]);

  if (pathname?.startsWith('/admin')) return null;

  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_PROJECT_ID}");`}
    </Script>
  );
}
