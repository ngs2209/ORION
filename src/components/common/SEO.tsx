import { Helmet } from 'react-helmet-async'
import { company } from '../../data/company'

export function SEO() {
  const title = `${company.name} | Conveyor Idlers, Rollers & Drum Pulleys Manufacturer in Hosur`
  const description =
    'Orion Technologies manufactures conveyor idlers, rollers, drum pulleys, gear-box drive units and supplies chillargi chemicals for mining, cement, and aggregate industries from our Hosur facility.'
  const url = `https://${company.website}`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#0a1f5c" />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={company.name} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={company.name} />
      <meta name="twitter:description" content="Excellent Transmission Solution — Conveyor Idlers, Rollers & Pulleys Manufacturer in Hosur, Tamil Nadu." />

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: company.name,
          url,
          description,
          email: company.email,
          telephone: company.phones[0],
          address: {
            '@type': 'PostalAddress',
            streetAddress: company.factory,
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
          },
        })}
      </script>
    </Helmet>
  )
}
