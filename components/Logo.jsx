export default function Logo({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 3v12" stroke="#a3a3a3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M18 21V9" stroke="#a3a3a3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 3c3 0 3 4 6 4s3-4 6-4" stroke="#737373" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}