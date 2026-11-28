// In Arabic text, runs of Latin letters (React, .NET, Laravel ...) sit inside
// <bdi dir="ltr">. A bracketed phrase is isolated as one RTL unit so the
// brackets and the words inside it keep their order.
const LATIN = /(\.?[A-Za-z][A-Za-z0-9.#+]*(?:[\s/]+[A-Za-z][A-Za-z0-9.#+]*)*)/;
const PAREN = /(\([^()]*\))/;

function latin(text, keyPrefix) {
  // A sentence-ending dot stays outside the Latin run so it lands on the
  // correct side in RTL.
  return text.split(LATIN).map((part, i) => {
    if (i % 2 === 0) return part;
    const m = part.match(/^(.*?)(\.*)$/);
    return (
      <span key={keyPrefix + i}>
        <bdi dir="ltr">{m[1]}</bdi>
        {m[2]}
      </span>
    );
  });
}

export default function Bidi({ text, active }) {
  if (!active || typeof text !== 'string') return text;
  return text.split(PAREN).map((part, i) =>
    i % 2 ? (
      <bdi key={'p' + i} dir="rtl">
        {latin(part, 'p' + i + '-')}
      </bdi>
    ) : (
      latin(part, 't' + i + '-')
    )
  );
}
