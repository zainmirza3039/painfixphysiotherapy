-- Remove the retired non-Multan city target from the online-only clinician profile.
-- Keep the online consultation service and clinician profile available.
-- Guard on the previous managed title so reruns do not overwrite later admin edits.
UPDATE public.clinician_profiles
SET
  city = 'Pakistan',
  seo_bio = 'Ariba Babar, DPT provides online video physiotherapy consultations through PainFix. Her profile covers structured assessment, rehabilitation planning, patient education and supervised clinical exposure; online suitability and availability are confirmed before booking.',
  meta_title = 'Ariba Babar DPT | Online Physiotherapy | PainFix',
  meta_description = 'Enquire about an online video physiotherapy consultation with Ariba Babar, DPT. Contact her directly on WhatsApp to confirm availability and suitability.',
  tags = ARRAY['Online physiotherapy', 'Video consultation', 'Patient education', 'Rehabilitation planning']::text[],
  intro = ARRAY[
    'Ariba Babar, DPT provides online video physiotherapy consultations through PainFix. Her approach focuses on structured assessment, rehabilitation planning, patient education and safe, patient-centred care.',
    'Online care is arranged after a suitability discussion. Message Ariba on WhatsApp to ask about availability and booking; this profile represents an online service, not a physical clinic or walk-in location.'
  ]::text[]
WHERE slug = 'ariba-babar'
  AND service_mode = 'online_only'
  AND meta_title = 'Ariba Babar DPT — Online Physiotherapy in Rahim Yar Khan | PainFix';
