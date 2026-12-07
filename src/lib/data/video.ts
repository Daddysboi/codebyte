export type WalkthroughChapter = {
  label: string
}

export const walkthrough = {
  videoId: 'Va_8uXpAKus',
  title: 'CareByte by CodeByte demo',
  duration: '28:45',
  poster: '/video/carebyte-demo.jpg',
  highlight: {
    start: 0,
    end: 90,
  },
} as const

export const walkthroughChapters: WalkthroughChapter[] = [
  { label: 'Patient registration' },
  { label: 'The clinical record' },
  { label: 'Consultations' },
  { label: 'Billing' },
  { label: 'Pharmacy and stock' },
  { label: 'Radiology and DICOM' },
]
