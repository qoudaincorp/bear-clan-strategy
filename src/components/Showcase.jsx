export default function Showcase(){
  const items = [
    { title: 'Indigenous Enterprise Consulting', desc: 'Consultation on Indigenous commercial and business enterprises.', tag: 'Advisory' },
    { title: 'Procurement with Indigenous Partners', desc: 'Secure and implement procurement opportunities for businesses that seek Indigenous-owned company involvement to win and manage contracts.', tag: 'Procurement' },
    { title: 'Negotiation Support', desc: 'Negotiation support for projects involving Indigenous communities.', tag: 'Negotiation' },
    { title: 'Deal Structuring for Reconciliation', desc: 'Structuring commercial deals with a focus on economic reconciliation.', tag: 'Deals' },
    { title: 'Engagement Advisory', desc: 'Advisory services for companies seeking to engage with Indigenous communities.', tag: 'Engagement' },
    { title: 'Regulatory & Cultural Navigation', desc: 'Assistance in navigating regulatory frameworks and cultural sensitivities.', tag: 'Regulatory' },
    { title: 'Relationship Building', desc: 'Relationship building with Indigenous communities.', tag: 'Community' },
    { title: 'Project & Take-out Financing', desc: 'Seeking financing for Indigenous projects and take-out financing.', tag: 'Finance' },
  ]
  return (
    <section id="showcase" className="section">
      <div className="container-fix">
        <h2 className="font-display text-3xl font-bold">What we do</h2>
        <p className="mt-2 text-stone-700">Specialized support for projects that respectfully and effectively partner with Indigenous communities.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <article key={i} className="glass p-6 hover:shadow-lg transition-shadow">
              <span className="text-xs font-semibold inline-block px-2 py-1 rounded"
                    style={{ backgroundColor: '#a24b3b', color: '#fff' }}>
                {it.tag}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-2 text-stone-700">{it.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
