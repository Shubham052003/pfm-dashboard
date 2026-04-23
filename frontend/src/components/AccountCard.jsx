export default function AccountCard({ account }) {
  if (!account) return null;

  // Extract values safely
  const name = account.name;
  const type = account.type;
  const mask = account.mask;
  const balance = account.balances?.current || 0;

  // Badge color based on type
  const getBadgeColor = () => {
    switch (type) {
      case "depository":
        return "bg-green-500";
      case "credit":
        return "bg-red-500";
      case "loan":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-4 mb-4">
      <div className="flex justify-between items-center">
        
        {/* Left side */}
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-gray-500 text-sm">
            **** {mask}
          </p>
        </div>

        {/* Right side */}
        <div className="text-right">
          <span
            className={`text-white text-xs px-2 py-1 rounded ${getBadgeColor()}`}
          >
            {type}
          </span>

          <p className="text-lg font-bold mt-2">
            ₹ {balance}
          </p>
        </div>

      </div>
    </div>
  );
}