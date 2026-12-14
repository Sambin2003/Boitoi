export const metadata = {
  title: "BoiToi - কথা বলার সাহস",
  description: "ভয়কে জয় করার ১০টি কৌশল - মাত্র ৯৯ টাকায়",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
