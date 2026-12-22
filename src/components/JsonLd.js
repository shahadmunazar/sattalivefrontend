export default function JsonLd({ data }) {
  if (!data) return null;
  const schemas = Array.isArray(data) ? data.filter(Boolean) : [data];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

