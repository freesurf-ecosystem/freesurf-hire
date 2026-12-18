import Head from 'next/head';
import { GetServerSideProps } from 'next';
import LandingPage from '../src/components/LandingPage';
import { generateOrganizationSchema, generateWebsiteSchema } from '../src/utils/schemaGenerator';

export default function HomePage() {
  const organizationSchema = generateOrganizationSchema();
  const websiteSchema = generateWebsiteSchema();

  return (
    <>
      <Head>
        <title>FreeSurf Hiring Network | Free Open-Source Marketplace for Contractors and Freelancers</title>
        <meta name="description" content="Find local contractors and remote freelancers with no lead fees or commissions, subscription optional. Contractors list for free and clients contact them directly." />
        <link rel="canonical" key="canonical" href="https://free.surf/" />
        <meta property="og:title" content="FreeSurf Hiring Network | Free Open-Source Marketplace for Contractors and Freelancers" />
        <meta property="og:description" content="Find local contractors and remote freelancers with no lead fees or commissions, subscription optional. Contractors list for free and clients contact them directly." />
        <meta property="og:url" content="https://free.surf/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="FreeSurf Hiring Network | Free Open-Source Marketplace for Contractors and Freelancers" />
        <meta name="twitter:description" content="Find local contractors and remote freelancers with no lead fees or commissions, subscription optional. Contractors list for free and clients contact them directly." />
        <script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        
        {/* Preconnect to external domains for better performance */}
        <link rel="preconnect" href="https://images.pexels.com" />
        <link rel="dns-prefetch" href="https://images.pexels.com" />
      </Head>
      <LandingPage />
    </>
  );
}

// Use Server-Side Rendering for homepage
// This allows dynamic content and prevents SSG issues
export const getServerSideProps: GetServerSideProps = async ({ resolvedUrl }) => {
  const requestUrl = new URL(`https://freesurf.tools${resolvedUrl}`);

  if (requestUrl.searchParams.has('ref')) {
    requestUrl.searchParams.delete('ref');

    const destination = `${requestUrl.pathname}${requestUrl.searchParams.toString() ? `?${requestUrl.searchParams.toString()}` : ''}`;

    return {
      redirect: {
        destination,
        permanent: true,
      },
    };
  }

  return {
    props: {},
  };
};