export const metadata = {
  title: 'SINU Bistroo - Social Media Content Factory',
  description: 'Upload photos & videos, get instant captions, previews & schedule',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'Arial, sans-serif', background: '#f5f5f5' }}>
        {children}
      </body>
    </html>
  )
}
