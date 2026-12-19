type HighlightCardProps = { kicker: string; title: string; body: string };

const HighlightCard = ({ kicker, title, body }: HighlightCardProps) => (
  <article className="panel panel-probe rounded-2xl px-7 py-6">
    <p className="label-mono text-faint">{kicker}</p>
    <h3 className="mt-3 text-xl font-semibold">{title}</h3>
    <p className="mt-1.5 leading-relaxed text-muted">{body}</p>
  </article>
);

export default HighlightCard;
