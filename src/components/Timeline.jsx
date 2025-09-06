export default function Timeline({ items = [] }) {
  return (
    <div className="relative pl-6">
      <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gray-200" />
      <ul className="space-y-6">
        {items.map((item, idx) => (
          <li key={idx} className="relative">
            <span className="absolute -left-0.5 top-1.5 h-3 w-3 rounded-full bg-sky-600" />
            <div className="card p-5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h4 className="font-semibold">{item.title}</h4>
                <span className="text-xs text-gray-500">{item.period}</span>
              </div>
              <p className="mt-2 text-gray-700">{item.description}</p>
              {item.tags?.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((t, i) => (
                    <span key={i} className="px-2 py-1 text-xs rounded-full bg-sky-100 text-sky-700">{t}</span>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
