/**
 * Copy and structured-data inputs for the interactive preview at /demo.
 * The preview itself is fixture-driven from `demo.ts`; this module holds only
 * what the server needs in order to render metadata.
 */

export const demoPreview = {
  seoDescription:
    'Click through a working preview of CareByte by CodeByte: clinic queue, patient records, encounter tabs, laboratory, pharmacy, radiology, billing and the audit trail. Synthetic records, nothing written.',
  featureList: [
    'Clinic queue by time waited',
    'Patient identity and clinical history',
    'Encounter tabs for vitals, notes, diagnosis, laboratory, radiology and medication',
    'Laboratory order and result release',
    'Pharmacy dispensing queue',
    'Radiology request and reporting',
    'Billing, care plan and claim status',
    'Audit trail of record access',
  ],
}
