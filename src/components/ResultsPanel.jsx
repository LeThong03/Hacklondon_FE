export default function ResultsPanel({ data, onSelectProperty }) {
    const scoreColour = data.avg_score >= 75 ? 'text-green-400'   // ← flipped: high = good
                      : data.avg_score >= 55 ? 'text-yellow-400'
                      : data.avg_score >= 35 ? 'text-orange-400'
                      : 'text-red-400';
  
    const pd = data.price_data;
  
    return (
      <div className="flex flex-col gap-3">
  
        {/* Score card */}
        <div className="bg-gray-800 rounded p-3">
          <p className="text-gray-400 text-sm">Area Score</p>
          <p className={`text-4xl font-bold ${scoreColour}`}>
            {data.avg_score}<span className="text-lg">/100</span>
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Flood: <strong>{data.flood_zone}</strong> ·{' '}
            Conservation: <strong>{data.constraints?.conservation ? 'Yes ⚠️' : 'No ✅'}</strong> ·{' '}
            Article 4: <strong>{data.constraints?.article4 ? 'Yes ⚠️' : 'No ✅'}</strong>
          </p>
        </div>
  
        {/* Price data */}
        {pd?.transactions > 0 && (
          <div className="bg-gray-800 rounded p-3 text-xs text-gray-300">
            <p className="font-bold mb-1 text-white">2025 Sale Prices</p>
            <div className="flex justify-between">
              <span>Avg price</span>
              <span className="text-green-400">£{pd.avg_price?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Range</span>
              <span>£{pd.min_price?.toLocaleString()} – £{pd.max_price?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Transactions</span>
              <span>{pd.transactions}</span>
            </div>
            {pd.recent_sales?.[0] && (
              <p className="mt-1 text-gray-400 truncate">
                Latest: {pd.recent_sales[0].address} — £{pd.recent_sales[0].price?.toLocaleString()}
              </p>
            )}
          </div>
        )}
  
        {/* Property list */}
        <p className="text-sm font-bold text-gray-300">
          Properties ({data.properties?.length || 0})
        </p>
        {data.properties?.map((prop, i) => (
          <div
            key={i}
            className="bg-gray-800 rounded p-2 cursor-pointer hover:bg-gray-700"
            onClick={() => onSelectProperty(prop)}
          >
            <p className="text-xs text-gray-300 truncate">{prop.address}</p>
            <div className="flex justify-between items-center mt-1">
              <span className="text-xs text-gray-400">EPC {prop.epc_band}</span>
              <span className={`text-sm font-bold ${
                prop.score >= 75 ? 'text-green-400'
                : prop.score >= 55 ? 'text-yellow-400'
                : 'text-red-400'
              }`}>
                {prop.score} · {prop.rating}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  }