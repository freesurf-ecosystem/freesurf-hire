import React from 'react';
import { ECOSYSTEM_TOOLS, ECOSYSTEM_GITHUB } from '../../config/ecosystem';

interface FooterProps {
  navigate?: (path: string) => void;
}

export default function Footer({ navigate }: FooterProps) {
  const handleInternalNav = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!navigate) return;
    event.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/logo-white.svg"
                alt="FreeSurf logo"
                className="h-12 w-auto object-contain"
              />
              <h3 className="text-xl font-bold">FreeSurf</h3>
            </div>
            <p className="text-gray-300 mb-4">
              FreeSurf is a free, open-source platform connecting clients and
              contractors directly. No middleman fees, no subscriptions necessary.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">For Clients</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a
                  href="/"
                  onClick={(event) => handleInternalNav(event, '/')}
                  className="hover:text-white transition-colors"
                >
                  Find a Pro
                </a>
              </li>
              <li>
                <a
                  href="/resources#client-resources"
                  onClick={(event) => handleInternalNav(event, '/resources#client-resources')}
                  className="hover:text-white transition-colors"
                >
                  Client Resources
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">For Contractors</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a
                  href="/join-as-contractor"
                  onClick={(event) => handleInternalNav(event, '/join-as-contractor')}
                  className="hover:text-white transition-colors"
                >
                  Join the Network
                </a>
              </li>
              <li>
                <a
                  href="/login"
                  onClick={(event) => handleInternalNav(event, '/login')}
                  className="hover:text-white transition-colors"
                >
                  Contractor Login
                </a>
              </li>
              <li>
                <a
                  href="/support"
                  onClick={(event) => handleInternalNav(event, '/support')}
                  className="hover:text-white transition-colors"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="/resources#contractor-resources"
                  onClick={(event) => handleInternalNav(event, '/resources#contractor-resources')}
                  className="hover:text-white transition-colors"
                >
                  Contractor Resources
                </a>
              </li>
              <li>
                <a href="/comparisons/free-upwork-alternative" className="hover:text-white transition-colors">
                  Upwork Alternative
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">FreeSurf Tools</h4>
            <ul className="space-y-2 text-gray-300">
              {ECOSYSTEM_TOOLS.filter((tool) => tool.href !== 'https://free.surf/calories').map((tool) =>
                tool.href ? (
                  <li key={tool.name}>
                    <a
                      href={tool.href}
                      title={tool.description}
                      className="hover:text-white transition-colors"
                    >
                      {tool.name}
                    </a>
                  </li>
                ) : (
                  <li key={tool.name} title={tool.description} className="text-gray-500">
                    {tool.name}
                  </li>
                )
              )}
              <li>
                <a href="/directories" className="hover:text-white transition-colors">
                  Directories
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} FreeSurf. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-2 sm:mt-0">
              <a
                href={ECOSYSTEM_GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                GitHub
              </a>
              <a href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Use
              </a>
              <a
                href="/support"
                onClick={(event) => handleInternalNav(event, '/support')}
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Support
              </a>
            </div>
          </div>
        </div>

        <details className="group border-t border-gray-800 mt-6 pt-6">
          <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-white [&::-webkit-details-marker]:hidden">
            Partnerships
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4 transition-transform group-open:rotate-180"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </summary>
          <div className="mt-4 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-gray-400">
            <span className="text-gray-500">Listed on</span>
            <a
              href="https://dang.ai"
              target="_blank"
              rel="noopener"
              className="hover:text-white transition-colors"
            >
              Dang.ai
            </a>
            <a
              href="https://twelve.tools"
              target="_blank"
              rel="noopener"
              className="hover:text-white transition-colors"
            >
              Twelve Tools
            </a>
          </div>
          <div className="grid w-full grid-cols-2 place-items-center gap-4 sm:grid-cols-3 lg:grid-cols-5">
            <a
              href="https://turbo0.com/item/freesurf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Listed on Turbo0"
              className="flex items-center justify-center"
            >
              <img
                src="https://img.turbo0.com/badge-listed-light.svg"
                alt="Listed on Turbo0"
                style={{ height: 54, width: 'auto', maxWidth: '100%' }}
              />
            </a>
            <a
              href="https://saascity.io"
              target="_blank"
              rel="noopener"
              aria-label="Featured on SaaSCity"
              className="flex items-center justify-center"
            >
              <img
                src="https://saascity.io/badges/featured-dark.svg"
                alt="Featured on SaaSCity"
                width={150}
                height={54}
                className="h-auto max-w-full object-contain"
              />
            </a>
            <a
              href="https://www.scrolllaunch.com/products/freesurf?ref=badge"
              target="_blank"
              rel="noopener"
              aria-label="Featured on ScrollLaunch"
              className="flex items-center justify-center"
            >
              <img
                src="https://www.scrolllaunch.com/api/badge/freesurf"
                alt="Featured on ScrollLaunch"
                width={188}
                height={48}
                className="h-auto max-w-full object-contain"
                loading="lazy"
              />
            </a>
            <a
              href="https://vibecodinglist.com/projects/freesurf-post-free-social-media-scheduler?utm_source=vcl_badge&utm_medium=builder_site&utm_campaign=listed_badge&utm_content=freesurf-post-free-social-media-scheduler"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Featured on VibeCoding List"
              className="flex items-center justify-center"
            >
              <img
                src="https://vibecodinglist.com/assets/embed-widget/featured-on-badge-dark.png"
                alt="Featured on VibeCoding List"
                width={200}
                height={51}
                className="h-auto max-w-full object-contain"
                loading="lazy"
              />
            </a>
            <a
              href="https://www.superlaun.ch/products/7305"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Featured on Super Launch"
              className="flex items-center justify-center"
            >
              <img
                src="https://www.superlaun.ch/badge.png"
                alt="Featured on Super Launch"
                width={100}
                height={100}
                className="h-14 w-auto max-w-full object-contain"
                loading="lazy"
              />
            </a>
            <a
              href="https://productwatch.io/products/freesurf-post?utm_source=badge"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Featured on Product Watch"
              className="flex items-center justify-center"
            >
              <img
                src="https://productwatch.io/backend/api/v1/badge/featured?productId=0164ea6c-758a-4daa-9f43-98493b7e7d59&darkMode=true"
                alt="FreeSurf Post - Featured on Product Watch"
                style={{ width: 250, maxWidth: '100%', height: 'auto' }}
                loading="lazy"
              />
            </a>
            <a
              href="https://peerpush.com/p/freesurf-post"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="FreeSurf Post on PeerPush"
              className="flex items-center justify-center"
            >
              <img
                src="https://peerpush.com/p/freesurf-post/badge.png"
                alt="FreeSurf Post on PeerPush"
                width={230}
                height={65}
                style={{ width: 230, maxWidth: '100%', height: 'auto' }}
                loading="lazy"
              />
            </a>
            <a
              href="https://launch-list.org/product/freesurf-post"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live on Launch List"
              className="flex items-center justify-center"
            >
              <img
                src="https://launch-list.org/badges/svg/launch_list_badge_live.svg"
                alt="Launch List Badge"
                style={{ height: 50, maxWidth: '100%', width: 'auto' }}
                loading="lazy"
              />
            </a>
            <a
              href="https://neeed.directory/products/freesurf-post?utm_source=freesurf-post"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Featured on neeed.directory"
              className="flex items-center justify-center"
            >
              <img
                src="https://neeed.directory/badges/neeed-badge-light.svg"
                alt="Featured on neeed.directory"
                width={139}
                height={20}
                style={{ width: 139, maxWidth: '100%', height: 'auto' }}
                loading="lazy"
              />
            </a>
            <a
              href="https://lift-off.sh/p/freesurf-post"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="FreeSurf Post on LiftOff"
              title="LiftOff launch badge"
              className="flex items-center justify-center"
            >
              <img
                src="https://lift-off.sh/images/badges/badgeLaunchedDark.webp"
                alt="FreeSurf Post on LiftOff Badge"
                width={200}
                height="auto"
                style={{ width: 200, maxWidth: '100%', height: 'auto' }}
                loading="lazy"
              />
            </a>
            <a
              href="https://saasrow.pwa.pit.world/for?site=free.surf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Listed on SaaRow"
              className="flex items-center justify-center"
            >
              <img
                src="https://saasrow.pwa.pit.world/for.svg?site=free.surf"
                alt="Listed on SaaRow"
                width={200}
                height={44}
                style={{ width: 200, maxWidth: '100%', height: 'auto' }}
                loading="lazy"
              />
            </a>
            <a
              href="https://nicklaunches.com/products/freesurf-post/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="FreeSurf Post on Nick Launches"
              className="flex items-center justify-center"
            >
              <img
                src="https://nicklaunches.com/badges/featured.png"
                alt="FreeSurf Post on Nick Launches"
                width={244}
                height={56}
                style={{ width: 244, maxWidth: '100%', height: 'auto' }}
                loading="lazy"
              />
            </a>
            <a
              href="https://showmebest.ai"
              target="_blank"
              aria-label="Featured on ShowMeBestAI"
              className="flex items-center justify-center"
            >
              <img
                src="https://showmebest.ai/badge/featured-badge-white.webp"
                alt="Featured on ShowMeBestAI"
                width={220}
                height={60}
                style={{ width: 220, maxWidth: '100%', height: 'auto' }}
                loading="lazy"
              />
            </a>
            <a
              href="https://findly.tools/freesurf-post?utm_source=freesurf-post&utm_medium=badge"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Featured on Findly.tools"
              className="flex items-center justify-center"
            >
              <img
                src="https://findly.tools/badges/findly-tools-badge-light.svg"
                alt="Featured on Findly.tools"
                width={175}
                height={55}
                style={{ width: 175, maxWidth: '100%', height: 'auto' }}
                loading="lazy"
              />
            </a>
          </div>
          </div>
        </details>
      </div>
    </footer>
  );
}
