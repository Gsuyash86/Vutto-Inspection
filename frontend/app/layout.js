export const metadata = {
  title: 'Bike Inspection System',
  description: 'Bike inspection and refurb flow management',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
