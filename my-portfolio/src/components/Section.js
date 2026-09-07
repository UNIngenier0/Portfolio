import { useReveal } from '../hooks/useReveal';

/** Envoltura comun: ancla de navegacion, encabezado y animacion de entrada. */
export default function Section({ id, kicker, title, lead, children, className = '' }) {
  const [ref, visible] = useReveal();

  return (
    <section id={id} ref={ref} className={`section reveal ${visible ? 'is-visible' : ''} ${className}`}>
      <div className="container">
        {(kicker || title) && (
          <header className="section-head">
            {kicker && <p className="kicker">{kicker}</p>}
            {title && <h2 className="section-title">{title}</h2>}
            {lead && <p className="section-lead">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
