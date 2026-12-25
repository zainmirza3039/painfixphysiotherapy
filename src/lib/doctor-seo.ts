import { pageMeta, canonical, breadcrumbLd } from "@/lib/seo";
import { SITE_URL, CLINIC_NAME, PHONE_TEL } from "@/components/site/constants";
import type { TeamMember } from "@/data/team";
import { isOnlineClinician } from "@/lib/clinician-service";

/**
 * Builds the profile page metadata and connected Person entity for a clinician.
 * The person is the main entity of a ProfilePage; no unverified credentials or
 * external identity links are inferred here.
 */
export function doctorProfileHead(doc: TeamMember) {
  const path = `/${doc.slug}`;
  const url = `${SITE_URL}${path}`;
  const onlineOnly = isOnlineClinician(doc);
  const isZainProfile = doc.slug === "dr-zain-ul-abideen-pt-multan";
  const isJalalProfile = doc.slug === "dr-jalal-ud-din-pt-multan";
  const metaTitle = onlineOnly
    ? `${doc.fullName} — Online Physiotherapy | PainFix`
    : isZainProfile
      ? "Dr Zain Ul Abideen PT, Physiotherapist in Multan | PainFix"
      : isJalalProfile
        ? "Dr. Jalal Ud Din PT | DPT Physiotherapist in Multan"
        : doc.profile.metaTitle;
  const metaDescription = onlineOnly
    ? `Online physiotherapy consultation enquiries with ${doc.fullName}. Ask about availability and suitability.`
    : isZainProfile
      ? "Dr Zain Ul Abideen PT is Founder & Head Physiotherapist at PainFix in Multan. View his DPT profile, clinical focus, rehabilitation approach and patient education guides."
      : isJalalProfile
        ? "Dr. Jalal Ud Din PT is a DPT-qualified Clinical Physiotherapist at PainFix in Multan, focusing on neurological and orthopaedic rehabilitation."
        : doc.profile.metaDescription;
  // Static imports are root-relative paths; admin-uploaded photos may be absolute URLs.
  const image = doc.photo
    ? /^https?:\\/\\//.test(doc.photo)
      ? doc.photo
      : `${SITE_URL}${doc.photo}`
    : undefined;

  return {
    meta: pageMeta({
      title: metaTitle,
      description: metaDescription,
      path,
      type: "article",
      image,
    }),
    links: canonical(path),
    scripts: [
      breadcrumbLd([
        { label: "Home", path: "/" },
        { label: doc.fullName, path },
      ]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${url}#profile`,
          url,
          name: `${doc.fullName} | PainFix Physiotherapy Clinic`,
          mainEntity: {
            "@type": "Person",
            "@id": `${url}#person`,
            name: doc.fullName,
            alternateName: doc.name,
            url,
            ...(image ? { image } : {}),
            jobTitle: isZainProfile ? "Founder & Head Physiotherapist" : doc.role,
            ...(isZainProfile
              ? {
                  hasCredential: {
                    "@type": "EducationalOccupationalCredential",
                    credentialCategory: "Doctor of Physical Therapy (DPT)",
                    name: "Doctor of Physical Therapy (DPT)",
                  },
                  hasOccupation: {
                    "@type": "Occupation",
                    name: "Clinical Physiotherapist",
                    occupationalCategory: "Physiotherapist",
                  },
                }
              : {}),
            ...(doc.whatsapp || doc.phoneDisplay || !onlineOnly
              ? {
                  telephone: doc.whatsapp
                    ? `+${doc.whatsapp}`
                    : doc.phoneDisplay || PHONE_TEL.replace("tel:", ""),
                }
              : {}),
            description: metaDescription,
            knowsAbout: doc.profile.expertise,
            ...(isZainProfile
              ? {
                  subjectOf: [
                    {
                      "@type": "BlogPosting",
                      "@id": `${SITE_URL}/blog/kamar-dard-kab-serious-hota-hai#article`,
                      headline: "Kamar Dard Symptoms: Kab Serious Hota Hai?",
                      url: `${SITE_URL}/blog/kamar-dard-kab-serious-hota-hai`,
                      author: { "@id": `${url}#person` },
                    },
                    {
                      "@type": "BlogPosting",
                      "@id": `${SITE_URL}/blog/best-exercises-for-lower-back-pain#article`,
                      headline: "Kamar Dard Ki 6 Exercises: Reps, Form & Safety",
                      url: `${SITE_URL}/blog/best-exercises-for-lower-back-pain`,
                      author: { "@id": `${url}#person` },
                    },
                  ],
                }
              : {}),
            ...(onlineOnly
              ? {
                  makesOffer: {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Online video physiotherapy consultation",
                      serviceType: "Online physiotherapy",
                    },
                  },
                }
              : {}),
            ...(!onlineOnly
              ? {
                  worksFor: {
                    "@type": "MedicalClinic",
                    "@id": `${SITE_URL}/#clinic`,
                    name: CLINIC_NAME,
                    url: SITE_URL,
                    ...(isZainProfile
                      ? {
                          founder: {
                            "@type": "Person",
                            "@id": `${url}#person`,
                            name: doc.fullName,
                          },
                        }
                      : {}),
                    areaServed: { "@type": "City", name: "Multan" },
                    address: {
                      "@type": "PostalAddress",
                      streetAddress:
                        "Usman Raja Market, Near Khair Ul Maarif School, Shalimar Colony",
                      addressLocality: "Multan",
                      addressRegion: "Punjab",
                      addressCountry: "PK",
                    },
                  },
                }
              : {
                  description:
                    "Online video physiotherapy only; no physical clinic is represented.",
                }),
          },
        }),
      },
    ],
  };
}
